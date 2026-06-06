<script setup lang="ts">
import { CheckIcon } from 'lucide-vue-next';

const router = useRouter();
const store = useUserStore()
 const config = useRuntimeConfig()
const storeUrl = ref('');
const user = useSupabaseUser()
const pricings = ref([])

const buy11 = async (url) => {
 
  const data = await useFetch('https://api.lemonsqueezy.com/v1/checkouts', {
    method: 'POST',
    headers: {
      Accept: 'application/vnd.api+json',
      'Content-Type': 'application/vnd.api+json',
      Authorization: `Bearer ${config.public.lemonsqueezySecretKey}`
    },
    body: {
      type: "checkouts",
       attributes: {
      
      "product_options": {
        "enabled_variants": [
          1
        ]
      },
     
     
      preview: true
    },
    relationships: {
      store: {
        data: {
          type: "stores",
          id: stores.value.data[0]
        }
      },
      variant: {
        data: {
          type: "variants",
          id: variant_id
        }
      }
    }
    }
  })
 
}
const resumeSubscription = async (id) => {

  const { data: subscriptions }  = await  $fetch(`https://api.lemonsqueezy.com/v1/subscriptions/${id}`, {
        headers: {
            Accept: 'application/vnd.api+json',
            'Content-Type': 'application/vnd.api+json',
            Authorization: `Bearer ${config.public.lemonsqueezySecretKey}`
    }, method: 'PATCH',
    body: {
      "data": {
        "type": "subscriptions",
        "id": id,
        "attributes": {
          "cancelled": false,

        }
      }
        }
  });
  if (subscriptions)
  {
    useRouter().push('/home')
   }
} 
const openLemonCheckout = (plan) => {
 let checkoutUrl = plan.paymentUrl
 
  checkoutUrl = checkoutUrl+`?checkout[email] = ${store.user.email} & checkout[name]=${store.user.first_name+' '+store.user.last_name} & checkout[custom][user_id]=${store.user.id}& checkout[custom][app]=${config.public.appDomain}& checkout[custom][plan_name]=${plan.name}`;
  if (typeof LemonSqueezy !== 'undefined') {
    LemonSqueezy.Setup({
      eventHandler: async(event) => {
        if (event.event === 'Checkout.Success') {
          // Handle a successful checkout
          const orderData = event.data.order; // Order data
           const { data: subscriptions }  = await useFetch(`https://api.lemonsqueezy.com/v1/orders/${orderData.data.id}/subscriptions`, {
        headers: {
            Accept: 'application/vnd.api+json',
            'Content-Type': 'application/vnd.api+json',
            Authorization: `Bearer ${config.public.lemonsqueezySecretKey}`
        }
   });
          if (orderData) {
               try {
                 const data = $fetch('/api/users/lemon_subscription', {
                  method: 'post',
                  body: {
                  user_id: store.user.id,
                    lemon_customer_id:String(orderData.data.attributes.customer_id),
                    lemon_product_id:String(orderData.data.attributes.first_order_item.product_id),
                    lemon_variant_id:String(orderData.data.attributes.first_order_item.variant_id),
                    subscription_id: String(subscriptions.value.data[0].id),
                    plan_name:plan.name
                  
                    }
                 })
                 if (data)
                 {
                          const user = await $fetch(`/api/users/${store.user.supabase_uid}`)
                      if (user) {
                        store.setUser(user)
                      }
                }
            }
            catch (error)
               {
                console.log(error)
              }
          } 
        }
      },
    });

    LemonSqueezy.Url.Open(checkoutUrl);
  }
};

const getCustomer = async () => {
 
   const { data: subscriptions }  = await useFetch('https://api.lemonsqueezy.com/v1/orders/2315210/subscriptions', {
        headers: {
            Accept: 'application/vnd.api+json',
            'Content-Type': 'application/vnd.api+json',
            Authorization: `Bearer ${config.public.lemonsqueezySecretKey}`
        }
   });
 
}

const getPricing = async() => {
  const { data } = await $fetch('/api/pricings')
 
  if (data)
  {
    pricings.value = data
  }
}
onMounted(() => {
  getPricing()
  window.createLemonSqueezy();
  
  })
</script>
<template>
  
      <div v-if="!pricings" class="h-64 w-full items-start gap-10 rounded-lg border p-10 md:grid-cols-[1fr_250px]">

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

  <div v-else class="isolate mx-auto mt-10 grid max-w-md grid-cols-1 gap-8 md:max-w-2xl md:grid-cols-2 lg:max-w-4xl xl:mx-0 xl:max-w-none xl:grid-cols-3">
     <div v-for="product in pricings.filter((e)=>e.name != 'Unlimited' && e.name != 'Free' )" class="rounded-3xl p-8 ring-1 ring-gray-200 transition duration-300 ease-in-out hover:ring-2 hover:ring-blue-600">
        <h3 id="tier-enterprise" class="text-lg font-semibold leading-8 text-gray-900">{{ product.name}}</h3>
        <p class="mt-4 text-sm leading-6 text-gray-600">{{ product.description}}.</p>
        <p class="mt-6 flex items-baseline gap-x-1">
          <!-- Price, update based on frequency toggle state -->
          <span class="text-4xl font-bold tracking-tight text-gray-900">${{ product.salePrice }}</span>
          <!-- Payment frequency, update based on frequency toggle state -->
          <span class="text-sm font-medium leading-6 text-gray-600">/{{ product.term }}</span>
        </p>
      
          <div v-if="!user && !store.user" @click="store.showLogin = true" aria-describedby="tier-startup" class="mt-6 block rounded-md bg-blue-600 px-3 py-2 text-center text-sm font-semibold leading-6 text-white shadow-sm hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600">
        Buy plan</div>
        <div v-else-if="store.user?.current_plan?.plan_name == product.name && store.user?.current_plan?.status == 'Cancelled'"  @click=resumeSubscription(store.user?.current_plan?.subscription_id) aria-describedby="tier-startup" class="mt-6 block rounded-md bg-blue-600 px-3 py-2 text-center text-sm font-semibold leading-6 text-white shadow-sm hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600">

        Resume
         
         </div>
        <div v-else-if="store.user?.current_plan?.plan_name == product.name && store.user?.current_plan?.status == 'Active'" disabled aria-describedby="tier-startup" class="mt-6 block rounded-md bg-green-600 px-3 py-2 text-center text-sm font-semibold leading-6 text-white shadow-sm hover:bg-green-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-600">

        Subscribed
         
         </div>
        <div v-else-if="store.user" @click="openLemonCheckout(product)" aria-describedby="tier-startup" class="mt-6 block rounded-md bg-blue-600 px-3 py-2 text-center text-sm font-semibold leading-6 text-white shadow-sm hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600">
          Buy plan</div>
      
        <ul role="list" class="mt-8 space-y-3 text-sm leading-6 text-gray-600">
          <li  v-for="feature in product?.allowedFeatures" class="flex gap-x-3">
            <svg class="h-6 w-5 flex-none text-blue-600" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
              <path fill-rule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clip-rule="evenodd" />
            </svg>
            {{feature}}
          </li>
         
        </ul>
      </div>
      
      </div>



        <!-- <div class="m-10 mx-auto max-w-md rounded-3xl ring-1 ring-gray-200 transition duration-300 ease-in-out hover:ring-2 hover:ring-blue-600 sm:mt-20 md:max-w-2xl lg:flex lg:max-w-4xl xl:max-w-7xl">
      <div class="p-8 sm:p-10 lg:flex-auto">
        <h3 class="text-2xl font-bold tracking-tight text-gray-900">{{ pricings.find((e)=>e.name == 'Unlimited')?.name }}</h3>
        <p class="mt-6 text-base leading-7 text-gray-600">{{ pricings.find((e)=>e.name == 'Unlimited')?.description }}.</p>
        <div class="mt-10 flex items-center gap-x-4">
          <h4 class="flex-none text-sm font-semibold leading-6 text-blue-600">What’s included</h4>
          <div class="h-px flex-auto bg-gray-100"></div>
        </div>
        <ul role="list"  class="mt-8 grid grid-cols-1 gap-4 text-sm leading-6 text-gray-600 sm:gap-6 md:grid-cols-2">
          <li  v-for="feature in pricings.find((e)=>e.name == 'Unlimited')?.allowedFeatures" class="flex gap-x-3">
            <svg class="h-6 w-5 flex-none text-blue-600" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
              <path fill-rule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clip-rule="evenodd" />
            </svg>
           {{feature  }}
          </li>
         
        </ul>
      </div>
      <div class="-mt-2 p-2 lg:mt-0 lg:w-full lg:max-w-md lg:flex-shrink-0">
        <div class="rounded-2xl bg-gray-50 py-10 text-center ring-1 ring-inset ring-gray-900/5 lg:flex lg:flex-col lg:justify-center lg:py-16">
          <div class="mx-auto max-w-xs px-8">
            <p class="text-base font-semibold text-gray-600">Pay once, own it forever</p>
            <p class="mt-6 flex items-baseline justify-center gap-x-2">
              <span class="text-5xl font-bold tracking-tight text-gray-900">${{ pricings.find((e)=>e.name == 'Unlimited')?.salePrice }}</span>
              <span class="text-sm font-semibold leading-6 tracking-wide text-gray-600">USD</span>
                <span class="text-sm font-medium leading-6 text-gray-600">/{{  pricings.find((e)=>e.name == 'Unlimited')?.term }}</span>
            </p>
            <a href="#" class="mt-10 block w-full rounded-md bg-blue-600 px-3 py-3 text-center text-base font-semibold text-white shadow-sm hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600">Get It Now</a>
            <p class="mt-6 text-sm leading-6 text-gray-600"><b>Buy With Confidence</b><br />7-day No Questions Asked Money Back Guarantee!</p>
          </div>
        </div>
      </div>
    </div> -->
<!--      
        <div v-for="product in pricings"
           class="grid grid-cols-3 w-full my-3 items-start gap-10 rounded-lg border p-10 "
      >
         <div class="grid gap-6 col-span-2">
            <h1 class="text-2xl font-bold sm:text-3xl">{{ product.name}}</h1>
     
        
          <ul class="grid gap-3 text-sm text-muted-foreground sm:grid-cols-2">
            <li v-for="feature in product.allowedFeatures" class="flex items-center">
              <CheckIcon class="w-5 h-5"/>
              
             {{ feature }}
            </li>
           
          </ul>
        </div>
        <div class="flex flex-col gap-4 text-center">
          <div class="flex justify-center">
          
            <h4 class="text-2xl sm:text-4xl font-bold">{{ product.salePrice }}$</h4>
            <p class="text-xl line-through -top-2 relative font-medium text-muted-foreground">
             {{ product.actualPrice }}$
            </p>
          </div>
         
             <button v-if="store.user?.current_plan.plan_name == product.name" disabled
            class="inline-flex items-center justify-center text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none ring-offset-background bg-primary text-primary-foreground hover:bg-primary/90 h-11 px-8 rounded-md"
            >Subscribed</button>
             <button v-else-if="store.user" @click="openLemonCheckout(product)"
            class="inline-flex items-center justify-center text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none ring-offset-background bg-primary text-primary-foreground hover:bg-primary/90 h-11 px-8 rounded-md"
            
            >Get Started</button
          >
        
            <button v-else @click="store.showLogin = true"
            class="inline-flex items-center justify-center text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none ring-offset-background bg-primary text-primary-foreground hover:bg-primary/90 h-11 px-8 rounded-md"
            
            >Get Started</button
          >
         
        
        </div>

      </div> -->
      <!-- </div> -->
</template>
