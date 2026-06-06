<template>
  <div>
    <button @click="buy">Checkout</button>
  </div>
</template>

<script setup>
const { product } = defineProps(['product'])
const config = useRuntimeConfig()
const store = useUserStore()

const lemonStore = config.public.lemonsqueezySecretKey
// const lemonProduct = import.meta.env.NUXT_PUBLIC_LEMONSQUEEZY_VARIANT_ID;
const user = useSupabaseUser()
const supabase = useSupabaseClient()

const buy = async () => {
  const params = new URLSearchParams()
  //   params.set('checkout[email]', 'user@example.com');
  //   params.set('checkout[custom][type]', 'gpt2api');
  //   params.set('checkout[custom][value]', '600000');
  //     params.set('checkout[custom][email]', 'user@example.com');

  const checkoutUrl =
    product.attributes.buy_now_url +
    `?checkout[email] = ${user.value.email} & checkout[name]=${
      store.user.first_name + ' ' + store.user.last_name
    }`
  openLemonCheckout(checkoutUrl)
  //   // Load the LemonSqueezy script dynamically
  //   const script = document.createElement('script');
  //   script.src = checkoutUrl;
  //   script.defer = true;
  //   document.head.appendChild(script);

  //   // Wait for the script to load and then open the Lemon Squeezy checkout
  //   await new Promise((resolve) => {
  //     script.onload = resolve;
  //   });
}

const openLemonCheckout = (checkoutUrl) => {
  if (typeof LemonSqueezy !== 'undefined') {
    LemonSqueezy.Setup({
      eventHandler: (event) => {
        if (event.event === 'Checkout.Success') {
          // Handle a successful checkout
          const orderData = event.data.order // Order data
          const subscriptionData = event.data.subscription // Subscription data

          if (orderData) {
            saveCheckoutData(orderData)
          }
        }
      },
    })

    LemonSqueezy.Url.Open(checkoutUrl)
  }
}
const saveCheckoutData = async (product) => {
  const {} = await supabase
    .from('lemonsqueezy_membership')
    .insert([
      {
        user_id: store.user.supabase_uid,
        lemon_customer_id: product.data.attributes.customer_id,
        lemon_product_id: product.data.attributes.first_order_item.product_id,
        lemon_variant_id: product.data.attributes.first_order_item.variant_id,
        lemon_invoice: product.data.attributes.urls.receipt,
      },
    ])
    .select()
}
onMounted(() => {})
</script>
