<template>
 <div class="flex-1 space-y-4 p-8 pt-6">
      <div class="sm:flex flex-wrap items-center justify-between space-y-2">
        <h2 class="text-3xl font-bold tracking-tight">
          Dashboard 
        </h2>
       
        <div class="sm:flex flex-wrap items-center space-x-2">
            <DateRangePicker  @date="handleDateUpdate"/>
          <!-- <Button @click="SendEmail">Download</Button> -->
        
        
        </div>
       
      </div>
   <!-- {{ lemon.subscriptions }} -->
        <div value="overview" class="space-y-4">
          <div class="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardHeader class="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle class="text-sm font-medium">
                  Total Revenue
                </CardTitle>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  class="h-4 w-4 text-muted-foreground"
                >
                  <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                </svg>
              </CardHeader>
              <CardContent v-if="store.settings.subscription_type == 'Stripe'">
                 <Skeleton v-if="!stripe" class="h-6 my-1 w-[80px]" />
                 <Skeleton v-if="!stripe" class="h-2 w-[80px]" />
                <div v-else class="text-2xl font-bold">
                  ${{ stripe?.available[0].amount/1000 }}
                  <p class="text-xs font-normal text-muted-foreground">
                  pending ${{ stripe?.pending[0].amount/1000 }}
                </p>
                </div>
                
              </CardContent>
              <CardContent v-else>
                 <Skeleton v-if="!lemon.store" class="h-6 my-1 w-[80px]" />
                 <Skeleton v-if="!lemon.store" class="h-2 w-[80px]" />
                <div v-else class="text-2xl font-bold">
                  ${{lemon.store.total_revenue }}
                  <p class="text-xs font-normal text-muted-foreground">
                  last 30 days ${{ lemon.store.thirty_day_revenue}}
                </p>
                </div>
                
              </CardContent>
            </Card>
            <Card>
              <CardHeader class="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle class="text-sm font-medium">
                  Users
                </CardTitle>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  class="h-4 w-4 text-muted-foreground"
                >
                  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
              </CardHeader>
               
              <CardContent>
                <Skeleton v-if="!users" class="h-6 my-1 w-[80px]" />
                 <Skeleton v-if="!users" class="h-2 w-[80px]" />
                <div v-else class="text-2xl font-bold">
                  +{{ usersNew?.length }}
                   <p class="text-xs font-normal text-muted-foreground">
                  +180.1% from last month
                </p>
                </div>
               
              </CardContent>
              
            </Card>
            <Card>
              <CardHeader class="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle class="text-sm font-medium">
                  Sales
                </CardTitle>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  class="h-4 w-4 text-muted-foreground"
                >
                  <rect width="20" height="14" x="2" y="5" rx="2" />
                  <path d="M2 10h20" />
                </svg>
              </CardHeader>
              <CardContent  v-if="store.settings.subscription_type == 'Stripe'">
                <div class="text-2xl font-bold">
                  ${{ transactions?.reduce((sum, obj) => sum + (obj.amount/1000), 0).toFixed(2) }}
                </div>
                <p class="text-xs text-muted-foreground">
                  +19% from last month
                </p>
              </CardContent>
              <CardContent v-else>
                  <Skeleton v-if="!lemon.store" class="h-6 my-1 w-[80px]" />
                 <Skeleton v-if="!lemon.store" class="h-2 w-[80px]" />
                <div v-else class="text-2xl font-bold">
                  ${{ lemon.store.total_sales }}
                </div>
                <p v-if="lemon.store" class="text-xs text-muted-foreground">
                last 30 days  ${{ lemon.store.thirty_day_sales }}
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader class="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle class="text-sm font-medium">
                  Active Now
                </CardTitle>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  class="h-4 w-4 text-muted-foreground"
                >
                  <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
                </svg>
              </CardHeader>
              <CardContent v-if="store.settings.subscription_type == 'Stripe'">
                 <Skeleton v-if="!users" class="h-6 my-1 w-[80px]" />
                 <Skeleton v-if="!users" class="h-2 w-[80px]" />
                <div v-else class="text-2xl font-bold">
                 {{ activeUsers?.length }}
               
                <p class="text-xs font-normal text-muted-foreground">
                  +201 since last hour
                </p> </div>
              </CardContent>
              <CardContent v-else>
                 <Skeleton v-if="!lemon.subscriptions" class="h-6 my-1 w-[80px]" />
                 <Skeleton v-if="!lemon.subscriptions" class="h-2 w-[80px]" />
                <div v-else class="text-2xl font-bold">
                 {{ lemon.subscriptions.data.filter((e)=>e.attributes.status == 'active').length }}
               
                <p class="text-xs font-normal text-muted-foreground">
                 Total : {{  lemon.subscriptions.meta.page.total }}
                </p> </div>
              </CardContent>
            </Card>
          </div>
          <div class="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
            <Card class="col-span-4">
              <CardHeader>
                <CardTitle>Overview</CardTitle>
              </CardHeader>
              <CardContent class="pl-2">
                 <Skeleton v-if="!users" class="h-72 my-1 w-full" />
                 
                <Overview v-else :data="usersNew"/>
              </CardContent>
            </Card>
            <Card class="col-span-3">
              <CardHeader>
                <CardTitle>Recent Sales</CardTitle>
                <CardDescription>
                  You made {{ transactions?.length }} sales this month.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div v-if="store.settings.subscription_type == 'Stripe'">
                   <Skeleton v-if="!transactions" class="h-72 my-1 w-full" />
                
                <RecentSales v-else :list="transactions" />
                </div>
                <div v-lse>
                   <Skeleton v-if="!lemon.orders" class="h-72 my-1 w-full" />
                
                <LemonOrders v-else :list="lemon.orders" />
                </div>
                
              </CardContent>
            </Card>
          </div>
         <div class="gap-4 py-5" v-if="store.settings.subscription_type=='Lemonsqueezy'">
          <CardHeader>
           <CardTitle>All Subscriptions List</CardTitle>
                <CardDescription>
                  List of all subscriptions we have in our app
                </CardDescription>
              </CardHeader>
           
              <LemonSubs v-if="lemon.subscriptions" :list="lemon.subscriptions" />
             
          </div>
         <div class="gap-4 py-5">
          <CardHeader>
           <CardTitle>All Users List</CardTitle>
                <CardDescription>
                  List of all users we have in our app
                </CardDescription>
              </CardHeader>
           
              <DataTable v-if="users?.length > 0" :columns="columns" :data="usersNew"/>
             
          </div>
         
        </div>
   
  
    </div>
</template>

<script setup lang="ts">
import Stripe from 'stripe';
import { columns } from "~/components/DataTable/column";
import type { User } from '~/components/DataTable/column';
import DateRangePicker from '~/components/DateRangePicker.vue';
import Overview from '~/components/Overview.vue';
import RecentSales from '~/components/RecentSales.vue';
import { Button } from '~/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '~/components/ui/card'
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '~/components/ui/tabs'
const store = useUserStore()
const config = useRuntimeConfig()
const customes = ref()
const data = ref<User[]>([])
const subscriptionsSub = ref('')
const supabase = useSupabaseClient()
const counter = useCounter()
const user = useSupabaseUser()
const users = ref()
const usersNew = ref()
const check = ref()
const userProfiles = ref([])
const authUsers = ref([])
const subscriptions = ref()
const stripe = ref()
const lemon = ref({
  orders: null,
  store:null,
  subscriptions:null
})
const date = ref()
const transactions = computed(() => {
  if (stripe.value) {
    let t = stripe?.value.transactions;
    return t?.filter((e) => {
      const transDate = new Date(e.created * 1000);
  
     if(date.value)
        return transDate >= date.value.start && transDate <= date.value.end && e.type == 'charge';
  else  return  e.type == 'charge';
      
    })
  }
  else return null
})
const activeUsers = computed(() => {
  let us = usersNew.value?.filter((e) => e.profile?.current_plan?.status == 'Active')
  return us;
})
const link = ref()
const log = async() => {
  const data = await $fetch('/api/admin/impersonate')
//  const actionLink =   new URLSearchParams({
//   token_hash: data.data.properties.hashed_token,
//   next: "/"
  //  })
  let token = data.data.properties?.email_otp
  const d =  await supabase.auth.verifyOtp({email:'ishmamazim2@gmail.com',type:'magiclink', token })

navigateTo('/home')

}

const handleDateUpdate = (newDate) => {

  usersNew.value = users.value.filter((user) => {
  const userDate = new Date(user.created_at);
  return userDate >= newDate.start && userDate <= newDate.end;
  }) 
 date.value = newDate

  
}

onMounted(async () => {
  getAuthUsers()
  if(store.settings.subscription_type == 'Stripe')
  {
  stripe.value = await getStripe()
 } 
 else if(store.settings.subscription_type == 'Lemonsqueezy')
  { getLemon()
  
 } 
  
  userProfiles.value = await getUsers()
 users.value = authUsers.value.map(item_1 => {
          
   const matchingData = userProfiles.value.find(item_2 => item_1.id === item_2.supabase_uid);
          
            return {...item_1,profile: matchingData ? matchingData : null};
            
 });
            usersNew.value = users.value.filter((e)=>e.profile != null)
 
})

 async function getStripe() {
    try {
      return await $fetch('/api/stripe')
    } catch (error) {
      console.error('Error fetching prices:', error)
      return null
    }
}
const getLemon = async() => {
  const { data:orders }  = await $fetch(`https://api.lemonsqueezy.com/v1/orders`, {
        headers: {
            Accept: 'application/vnd.api+json',
            'Content-Type': 'application/vnd.api+json',
            Authorization: `Bearer ${config.public.lemonsqueezySecretKey}`
        }
    });
  const { data:stores }  = await $fetch(`https://api.lemonsqueezy.com/v1/stores`, {
        headers: {
            Accept: 'application/vnd.api+json',
            'Content-Type': 'application/vnd.api+json',
            Authorization: `Bearer ${config.public.lemonsqueezySecretKey}`
        }
    });
  const subscriptions   = await $fetch(`https://api.lemonsqueezy.com/v1/subscriptions`, {
        headers: {
            Accept: 'application/vnd.api+json',
            'Content-Type': 'application/vnd.api+json',
            Authorization: `Bearer ${config.public.lemonsqueezySecretKey}`
        }
    });
    lemon.value.store = stores[0].attributes
    lemon.value.subscriptions = subscriptions
    lemon.value.orders = orders

}
  async function getUsers() {
    {
          const userAcc = await $fetch('/api/users')
          
         return userAcc
    }
}
   async function getAuthUsers(): Promise<User[]> {
    {
          const { data: { users }, error } = await $fetch('/api/admin/users')
          authUsers.value = users
     
    }
  }

</script>

<style  scoped>

</style>