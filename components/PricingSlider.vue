<script setup lang="ts">
const router = useRouter()
const store = useUserStore()

const config = useRuntimeConfig()
const storeUrl = ref('')
const user = useSupabaseUser
const pricings = ref([])

const buy11 = async (url) => {
  const data = await useFetch('https://api.lemonsqueezy.com/v1/checkouts', {
    method: 'POST',
    headers: {
      Accept: 'application/vnd.api+json',
      'Content-Type': 'application/vnd.api+json',
      Authorization: `Bearer ${config.public.lemonsqueezySecretKey}`,
    },
    body: {
      type: 'checkouts',
      attributes: {
        product_options: {
          enabled_variants: [1],
        },

        preview: true,
      },
      relationships: {
        store: {
          data: {
            type: 'stores',
            id: stores.value.data[0],
          },
        },
        variant: {
          data: {
            type: 'variants',
            id: variant_id,
          },
        },
      },
    },
  })
}

const openLemonCheckout = (plan) => {
  let checkoutUrl = plan.paymentUrl

  checkoutUrl =
    checkoutUrl +
    `?checkout[email] = ${store.user.email} & checkout[name]=${
      store.user.first_name + ' ' + store.user.last_name
    }`
  if (typeof LemonSqueezy !== 'undefined') {
    LemonSqueezy.Setup({
      eventHandler: async (event) => {
        if (event.event === 'Checkout.Success') {
          // Handle a successful checkout
          const orderData = event.data.order // Order data
          const { data: subscriptions } = await useFetch(
            `https://api.lemonsqueezy.com/v1/orders/${orderData.data.id}/subscriptions`,
            {
              headers: {
                Accept: 'application/vnd.api+json',
                'Content-Type': 'application/vnd.api+json',
                Authorization: `Bearer ${config.public.lemonsqueezySecretKey}`,
              },
            }
          )
          if (orderData) {
            try {
              const data = $fetch('/api/users/lemon_subscription', {
                method: 'post',
                body: {
                  user_id: store.user.id,
                  lemon_customer_id: String(
                    orderData.data.attributes.customer_id
                  ),
                  lemon_product_id: String(
                    orderData.data.attributes.first_order_item.product_id
                  ),
                  lemon_variant_id: String(
                    orderData.data.attributes.first_order_item.variant_id
                  ),
                  subscription_id: String(subscriptions.value.data[0].id),
                  plan_name: plan.name,
                },
              })
              if (data) {
                const user = await $fetch(
                  `/api/users/${store.user.supabase_uid}`
                )
                if (user) {
                  store.setUser(user)
                }
              }
            } catch (error) {
              console.log(error)
            }
          }
        }
      },
    })

    LemonSqueezy.Url.Open(checkoutUrl)
  }
}
const getCustomer = async () => {
  const { data: subscriptions } = await useFetch(
    'https://api.lemonsqueezy.com/v1/orders/2315210/subscriptions',
    {
      headers: {
        Accept: 'application/vnd.api+json',
        'Content-Type': 'application/vnd.api+json',
        Authorization: `Bearer ${config.public.lemonsqueezySecretKey}`,
      },
    }
  )
}

const getPricing = async () => {
  const { data } = await $fetch('/api/pricings')

  if (data) {
    pricings.value = data
  }
}
onMounted(() => {
  getPricing()
  window.createLemonSqueezy()
})
</script>
<template>
  <div class="mx-auto max-w-2xl py-12 px-6 lg:px-8">
    <!-- <div>
      <h1 class="px-2 font-semibold text-yellow-600">This is a PRO feature . Please subscribe to any of our PRO subscriptions to unlock this feature</h1>
    </div> -->
    <div class="mx-auto max-w-4xl text-center">
      <h2 class="text-base font-semibold leading-7 text-blue-600">
        LIMITED TIME OFFER
      </h2>
      <p
        class="mt-2 text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl"
      >
        Special Lifetime deal
      </p>
    </div>
    <p
      class="mx-auto mb-6 mt-6 max-w-2xl text-center text-lg leading-8 text-gray-600"
    >
      Design database schemas in minutes with a one time investment.
    </p>
    <div
      v-if="!pricings"
      class="h-64 w-full items-start gap-10 rounded-lg border p-10 md:grid-cols-[1fr_250px]"
    >
      {{ pricings }}
      <div class="animate-pulse flex space-x-4">
        <div class="flex-1 space-y-6 py-1">
          <div class="h-2 bg-slate-200 rounded col-span-2"></div>
          <div class="h-2 bg-slate-200 rounded"></div>
          <div class="space-y-3">
            <div class="grid grid-cols-3 gap-4">
              <div class="h-2 bg-slate-200 rounded col-span-2"></div>
              <div class="h-2 bg-slate-200 rounded col-span-1"></div>
            </div>
            <div class="h-2 bg-slate-200 rounded"></div>
          </div>
        </div>
      </div>
    </div>
    <div class="!space-y-4">
      <div
        v-for="product in pricings"
        class="relative grid cursor-pointer grid-cols-2 rounded-lg border bg-white px-6 py-4 shadow-sm hover:border-blue-600 hover:ring-2 hover:ring-blue-600 focus:outline-none sm:flex sm:justify-between transition duration-300 ease-in-out"
      >
        <div class="flex items-center">
          <span class="flex flex-col text-sm">
            <span class="text-lg font-semibold text-gray-900">{{
              product.name
            }}</span>
            <span class="text-gray-500 flex flex-col">
              <span
                v-for="feature in product.allowedFeatures"
                class="block sm:inline"
                >{{ feature }}</span
              >
            </span>
          </span>
        </div>
        <div class="mt-2 flex-row text-sm sm:ml-4 sm:mt-0 sm:text-right">
          <div class="text-center text-4xl font-bold text-gray-900">
            ${{ product.salePrice }}
          </div>
          <div class="ml-1 text-center text-gray-500 sm:ml-0">
            {{ product.term }}
          </div>
          <div class="my-3 block text-center">
            <button
              v-if="!store.user"
              @click=";(store.showLogin = true), (store.showPricing = false)"
              class="mt-6 rounded-md bg-blue-600 px-6 py-2 text-center text-sm font-semibold leading-6 text-white shadow-sm hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
              Buy Now s
            </button>
            <button
              v-else-if="store.user?.current_plan?.plan_name == product.name"
              disabled
              class="mt-6 rounded-md bg-blue-600 px-6 py-2 text-center text-sm font-semibold leading-6 text-white shadow-sm hover:bg-blue-500 focus-visible:outline disabled:opacity-50 disabled:pointer-events-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
              Subscribed
            </button>
            <button
              v-else-if="store.user"
              @click="openLemonCheckout(product)"
              class="mt-6 rounded-md bg-blue-600 px-6 py-2 text-center text-sm font-semibold leading-6 text-white shadow-sm hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
              Buy Now
            </button>
          </div>
        </div>

        <span
          class="pointer-events-none absolute -inset-px rounded-lg border-2"
          aria-hidden="true"
        ></span>
      </div>
      <div class="text-sm text-gray-500">
        ** Buy with confidence. <br />
        ** 7 days money back guarantee, whatever reason.
      </div>
    </div>
  </div>
</template>
