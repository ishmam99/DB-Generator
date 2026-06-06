<template>
  <div>
    <TestingPhaseDialog class="z-30"/>
    <div
    class="min-h-screen bg-white dark:bg-black">
    <div class="container m-auto px-6 py-20 md:px-12 lg:px-20">
      <!-- <div class="m-auto text-center lg:w-8/12 xl:w-7/12">
         <h1>Products</h1>
         {{ stripe }}
    <ul>
      <li v-for="product in products" :key="product.id">{{ product.name }}</li>
    </ul>
        <h2 class="text-2xl text-gray-800 dark:text-gray-200 font-bold md:text-4xl">Full Stack Jack Pro.
        </h2>
      </div> -->
      <div class="mt-12 m-auto -space-y-4 items-center justify-center md:flex md:space-y-0 md:-space-x-4 xl:w-10/12">
        <div class="relative -mx-4 group md:w-6/12 md:mx-0 lg:w-5/12 z-20">
          <div aria-hidden="true"
            class="absolute top-0 w-full h-full dark:bg-black border-2  border-indigo-500/50 rounded-2xl bg-white shadow-xl transition duration-500 group-hover:scale-105 lg:group-hover:scale-110">
          </div>
          <div class="relative p-6 space-y-6 lg:p-8">
            <h3 class="text-3xl text-gray-700 font-semibold text-center">Pro Membership</h3>
            <div>
              <div class="relative flex justify-around">
                <div class="flex items-end">
                  <span class="text-8xl text-gray-800 dark:text-gray-500 font-bold leading-0">9.99</span>
                  <div class="pb-2">
                    <span class="block text-2xl text-gray-700 dark:text-gray-500 font-bold">$ monhtly</span>
                  </div>
                </div>
              </div>
            </div>
            <ul role="list" class="w-max space-y-4 py-6 m-auto text-gray-600">
              <li class="space-x-2">
                <span class="text-purple-500 font-semibold">&check;</span>
                <span>Early access to content</span>
              </li>
              <li class="space-x-2">
                <span class="text-purple-500 font-semibold">&check;</span>
                <span>Access to newsletter</span>
              </li>
              <li class="space-x-2">
                <span class="text-purple-500 font-semibold">&check;</span>
                <span>Support Full Stack Jack</span>
              </li>
            </ul>
            <button v-if="user == null" @click="goToRegister"
              class="block w-full py-3 px-6 text-center rounded-xl transition duration-500 hover:scale-110  bg-purple-600 hover:bg-purple-700 active:bg-purple-800 focus:bg-indigo-600">
              <span class="text-white font-semibold">
                Sign Up and Subscribe
              </span>
            </button>
            <form v-else action="/stripe" method="POST">
              <input type="hidden" name="lookup_key" value="price_1O1otrKGnxnRW2FljXvRaY1E" />
              <input type="hidden" name="user_id" :value="user.id" />
              <button type="submit" title="Submit"
                class="block w-full py-3 px-6 text-center rounded-xl transition duration-500 hover:scale-110  bg-purple-600 hover:bg-purple-700 active:bg-purple-800 focus:bg-indigo-600">
                <span class="text-white font-semibold">
                  Subscribe Now
                </span>
              </button>
            </form>
          </div>
        </div>
        <div class="relative -mx-4 group md:w-6/12 md:mx-0 lg:w-5/12 z-20">
          <div aria-hidden="true"
            class="absolute top-0 w-full h-full dark:bg-black border-2  border-indigo-500/50 rounded-2xl bg-white shadow-xl transition duration-500 group-hover:scale-105 lg:group-hover:scale-110">
          </div>
          <div class="relative p-6 space-y-6 lg:p-8">
            <h3 class="text-3xl text-gray-700 font-semibold text-center">Pro Membership</h3>
            <div>
              <div class="relative flex justify-around">
                <div class="flex items-end">
                  <span class="text-8xl text-gray-800 dark:text-gray-500 font-bold leading-0">111.11</span>
                  <div class="pb-2">
                    <span class="block text-2xl text-gray-700 dark:text-gray-500 font-bold">$ yearly</span>
                  </div>
                </div>
              </div>
            </div>
            <ul role="list" class="w-max space-y-4 py-6 m-auto text-gray-600">
              <li class="space-x-2">
                <span class="text-purple-500 font-semibold">&check;</span>
                <span>Early access to content</span>
              </li>
              <li class="space-x-2">
                <span class="text-purple-500 font-semibold">&check;</span>
                <span>Access to newsletter</span>
              </li>
              <li class="space-x-2">
                <span class="text-purple-500 font-semibold">&check;</span>
                <span>Support Full Stack Jack</span>
              </li>
            </ul>
            <button v-if="user == null" @click="goToRegister"
              class="block w-full py-3 px-6 text-center rounded-xl transition duration-500 hover:scale-110  bg-purple-600 hover:bg-purple-700 active:bg-purple-800 focus:bg-indigo-600">
              <span class="text-white font-semibold">
                Sign Up and Subscribe
              </span>
            </button>
           
            <form v-else action="/stripe" method="POST"> 
              <input type="hidden" name="lookup_key" value="price_1O1otrKGnxnRW2FljX7GJvgS" />
              <input type="hidden" name="user" :value="user.email" />
              <button type="submit" title="Submit"
                class="block w-full py-3 px-6 text-center rounded-xl transition duration-500 hover:scale-110  bg-purple-600 hover:bg-purple-700 active:bg-purple-800 focus:bg-indigo-600">
                <span class="text-white font-semibold">
                  Subscribe Now
                </span>
              </button>
            </form>
          </div>
        </div>

      </div>
    </div>
  </div>
  
  </div>
</template>

<script setup lang="ts">0
0.

// Call the composable to get the Stripe instance
const stripe = await useClientStripe()
const user = useSupabaseUser()
let products = null;

// const fetchProducts = async () => {
//   try {
//     // Fetch products using Stripe instance
//     const response = await stripe.products.list();
//     products = response.data;
//   } catch (error) {
//     console.error('Error fetching products:', error);
//   }
// };

// fetchProducts();
</script>