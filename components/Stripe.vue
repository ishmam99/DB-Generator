
<template>

   
      <div v-if="!loaded" class="h-64 w-full items-start gap-10 rounded-lg border p-10 md:grid-cols-[1fr_250px]">

     
    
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
      <div v-else v-for="price in prices"
        class="grid w-full items-start gap-10 rounded-lg border p-10 md:grid-cols-[1fr_250px]"
      >
    
        <div class="grid gap-6">
            <h1 class="text-2xl font-bold sm:text-3xl">{{ price.product.name}}</h1>
          <h3 class="text-lg sm:text-xl font-bold md:text-2xl">
            What's included in the {{ price.nickname }}
          </h3>
          <ul class="grid gap-3 text-sm text-muted-foreground sm:grid-cols-2">
            <li class="flex items-center">
              <CheckIcon />
              
              Unlimited Posts
            </li>
            <li class="flex items-center">
               <CheckIcon />
              
              Unlimited Users
            </li>
            <li class="flex items-center">
               <CheckIcon />
              
              Custom domain
            </li>
            <li class="flex items-center">
               <CheckIcon />
              
              Dashboard Analytics
            </li>
            <li class="flex items-center">
                <CheckIcon />
              
              Access to Discord
            </li>
            <li class="flex items-center">
                <CheckIcon />
              
              Premium Support
            </li>
          </ul>
        </div>
        <div class="flex flex-col gap-4 text-center">
          <div>
            <h4 class="text-2xl sm:text-7xl font-bold">${{ price.unit_amount/100}}</h4>
            <p class="text-sm font-medium text-muted-foreground">
              Billed Monthly
            </p>
          </div>
            <form v-if="user" action="/api/stripe/subscription/create" method="POST">
              <input type="hidden" name="price_id" :value="price.id" />
              <input type="hidden" name="user_email" :value="user.email" />
          <button type="submit" 
            class="inline-flex items-center justify-center text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none ring-offset-background bg-primary text-primary-foreground hover:bg-primary/90 h-11 px-8 rounded-md"
            
            >Get Started</button
          >
          </form>
          <nuxt-link v-else to="/login">
               <button 
            class="inline-flex items-center justify-center text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none ring-offset-background bg-primary text-primary-foreground hover:bg-primary/90 h-11 px-8 rounded-md"
            
            >Get Started</button
          >
          </nuxt-link>
        </div>
      </div>
      
  

</template>

<script setup>
import { CheckIcon } from 'lucide-vue-next';


const  user  = useSupabaseUser()
const prices = ref()
const loaded = ref(false)

onMounted(async () => {
  
prices.value = await getPrices()
async function getPrices() {
  try {
    return await $fetch('/api/stripe/prices')
  } catch (error) {
    console.error('Error fetching prices:', error)
    return null
  }
}


loaded.value = true
})
// console.log('subs',subs.value)
</script>

<style lang="scss" scoped></style>
