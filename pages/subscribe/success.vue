<template>
  <div class="loading-overlay flex gap-2">
    <div v-if="isLoading">
      <div class="loading-spinner"></div>
      <h1>Please Wait ...</h1>
    </div>
    <div v-else>
      <h1 class="text-2xl text-green-400 flex items-center">
        Subscription Successfull <CheckCircledIcon class="w-14 h-14" />
      </h1>
    </div>
  </div>
</template>
<script setup lang="ts">
import { CheckCircledIcon } from '@radix-icons/vue'
import moment from 'moment'
import Stripe from 'stripe'
const isLoading = ref(true)
onMounted(async () => {
  try {
    const supabase = useSupabaseClient()
    const config = useRuntimeConfig()
    const store = useUserStore()
    const stripe = new Stripe(config.public.stripeSecretKey, null)
    const {
      data: { user },
    } = await supabase.auth.getUser()
    const route = useRoute()
    let customer: Stripe.Response<Stripe.Customer | Stripe.DeletedCustomer>
    const session_id = route?.query?.session_id
    const session = await stripe.checkout.sessions.retrieve(
      route?.query?.session_id as string
    )
    const invoice = await stripe.invoices.retrieve(session.invoice as string)
    const subscription = await stripe.subscriptions.retrieve(
      invoice.subscription as string
    )
    customer = await stripe.customers.retrieve(session?.customer as string)
    if (session_id) {
      const data = $fetch('/api/users/stripe_subscription', {
        method: 'post',
        body: {
          user_id: store.user.id,
          stripe_customer_id: customer.id,
          stripe_product_id: subscription.plan.product,
          stripe_subscription_id: subscription.id,
          stripe_invoice_id: invoice.id,
          name: subscription.plan.nickname,
          recurring_type: subscription.plan.interval,
          valid_till: moment
            .unix(subscription.current_period_end)
            .format('MMM Do YY'),
        },
      })

      if (data) {
        store.user.stripe_customer_id = customer.id
      }
    }
  } catch (error) {
    console.error('Error:', error)
  } finally {
    // Set isLoading to false after the asynchronous operations are complete
    isLoading.value = false
    navigateTo('/profile/billings')
  }
})
</script>

<style scoped>
.loading-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(255, 255, 255, 0.8); /* Semi-transparent white background */
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 9999; /* Ensure the loading overlay appears above other elements */
}

.loading-spinner {
  border: 4px solid rgba(0, 0, 0, 0.3); /* Light gray border */
  border-top: 4px solid #3498db; /* Blue border on top */
  border-radius: 50%;
  width: 50px;
  height: 50px;
  animation: spin 1s linear infinite; /* Rotate animation */
}

@keyframes spin {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}
</style>
