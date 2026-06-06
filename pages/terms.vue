<template>
  <header class="bg-white border-b mb-24 fixed top-[-10] w-full">
    <nav
      class="grid grid-cols-3 max-w-screen-xl mx-auto items-center justify-between p-2"
      aria-label="Global"
    >
      <div
        class="col-span-3 lg:col-span-2 flex flex-col lg:flex-row justify-between"
      >
        <div class="relative inline-block text-left">
          <div class="flex justify-between lg:pr-8 items-center">
            <label id="listbox-label" class="sr-only"
              >Select MakeMy product</label
            >
            <div class="relative">
              <div class="inline-flex items-center">
                <!-- <svg xmlns="http://www.w3.org/2000/svg" height="24" viewBox="0 -960 960 960" width="24" fill="#5f6368">
							<path d="M480-80q-33 0-56.5-23.5T400-160h160q0 33-23.5 56.5T480-80ZM320-200v-80h320v80H320Zm10-120q-69-41-109.5-110T180-580q0-125 87.5-212.5T480-880q125 0 212.5 87.5T780-580q0 81-40.5 150T630-320H330Zm24-80h252q45-32 69.5-79T700-580q0-92-64-156t-156-64q-92 0-156 64t-64 156q0 54 24.5 101t69.5 79Zm126 0Z"/>
						 </svg> -->
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  height="24"
                  viewBox="0 -960 960 960"
                  width="24"
                  fill="#5f6368"
                >
                  <path
                    d="m260-520 220-360 220 360H260ZM700-80q-75 0-127.5-52.5T520-260q0-75 52.5-127.5T700-440q75 0 127.5 52.5T880-260q0 75-52.5 127.5T700-80Zm-580-20v-320h320v320H120Zm580-60q42 0 71-29t29-71q0-42-29-71t-71-29q-42 0-71 29t-29 71q0 42 29 71t71 29Zm-500-20h160v-160H200v160Zm202-420h156l-78-126-78 126Zm78 0ZM360-340Zm340 80Z"
                  />
                </svg>
                <div
                  class="inline-flex items-center gap-x-1.5 rounded-l-md px-2 py-2 text-gray-600"
                >
                  <label class="text-xl font-bold">MakeMy</label>
                  <Select v-model="currentApp"  aria-labelledby="makemy-product-label" class="overflow-y-scroll">
                    <SelectTrigger
                      class="p-1 w-full px-3 py-2 overflow-hidden inline-flex items-center rounded-md bg-gray-100 h-11 border-none text-xl font-bold text-gray-600 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-600 focus:ring-offset-2 focus:ring-offset-gray-50" aria-label="Select MakeMy product"
                    >
                      <SelectValue placeholder="Type" />
                    </SelectTrigger>
                    <SelectContent class="">
                      <SelectGroup
                        class="rounded-md text-xl font-bold text-gray-600 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-600 focus:ring-offset-2 focus:ring-offset-gray-50"
                      >
                        <SelectItem value="sitemap.so" class="text-xl">
                          Sitemap
                        </SelectItem>
                      </SelectGroup>

                      <SelectGroup
                        class="rounded-md text-xl font-bold text-gray-600 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-600 focus:ring-offset-2 focus:ring-offset-gray-50"
                      >
                        <SelectItem value="makemyjson.com" class="text-xl">
                          JSON
                        </SelectItem>
                      </SelectGroup>
                      <SelectGroup
                        class="rounded-md text-xl font-bold text-gray-600 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-600 focus:ring-offset-2 focus:ring-offset-gray-50"
                      >
                        <SelectItem value="makemydb.com" class="text-xl">
                          DB
                        </SelectItem>
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
            <a
              href="#"
              @click="scrollToLoginForm"
              class="lg:hidden text-lg font-medium leading-6 text-gray-400 hover:text-gray-600 text-right"
              >Login</a
            >
          </div>
          <div
            id="product-menu"
            class="absolute right-0 z-10 mt-2 w-32 origin-top-right rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none"
            role="menu"
            aria-orientation="vertical"
            aria-labelledby="product-menu-button"
            tabindex="-1"
            style="display: none"
          >
            <div class="py-1" role="none">
              <a
                href="https://makemysitemap.com"
                class="text-gray-600 block px-4 py-2 text-xl font-bold hover:bg-gray-100"
                role="menuitem"
                tabindex="-1"
                id="product-menu-item-0"
              >
                Sitemap
              </a>
              <a
                href="https://makemyjson.com"
                class="text-gray-600 block px-4 py-2 text-xl font-bold hover:bg-gray-100"
                role="menuitem"
                tabindex="-1"
                id="product-menu-item-1"
              >
                JSON
              </a>
              <a
                href="https://makemydb.com"
                class="text-gray-600 block px-4 py-2 text-xl font-bold hover:bg-gray-100"
                role="menuitem"
                tabindex="-1"
                id="product-menu-item-2"
              >
                DB
              </a>
            </div>
          </div>
        </div>

        <div class="hidden lg:flex lg:gap-x-12 mr-8 pr-4 items-center">
         <nuxt-link to="/home"
            class="text-lg font-medium leading-6 text-gray-400 hover:text-gray-600"
            >Home</nuxt-link
          >
          <nuxt-link
           to="/changelog"
            class="text-lg font-medium leading-6 text-gray-400 hover:text-gray-600"
            >Changelog</nuxt-link
          >
          <nuxt-link
           to="/pricing"
            class="text-lg font-medium leading-6 text-gray-400 hover:text-gray-600"
            >Pricing</nuxt-link
          >
          <nuxt-link
          to="/"
            @click="showLogin = !showLogin"
            class="text-lg font-medium leading-6 text-gray-700 hover:text-gray-600"
          >
            Login
          </nuxt-link>
        </div>
        <div class="lg:hidden flex gap-x-6 p-4 items-center border-t">
         <nuxt-link to="/home"
            class="text-base font-medium leading-6 text-gray-400 hover:text-gray-600"
            >Home</nuxt-link
          >
          <a
            href="#features"
            class="text-base font-medium leading-6 text-gray-400 hover:text-gray-600"
            >Features</a
          >
          <nuxt-link
            to="/pricing"
            class="text-base font-medium leading-6 text-gray-400 hover:text-gray-600"
            >Pricing</nuxt-link
          >
          <nuxt-link
           to="/changelog"
            class="text-base font-medium leading-6 text-gray-400 hover:text-gray-600"
            >Changelog</nuxt-link
          >
        </div>
      </div>
      <div></div>
    </nav>
  </header>

  <main class="fixed -z-10">
    <div class="fixed inset-0 -z-10 overflow-hidden">
      <svg
        class="absolute left-[max(50%,25rem)] top-0 h-[64rem] w-[128rem] -translate-x-1/2 stroke-stone-200 [mask-image:radial-gradient(64rem_64rem_at_top,white,transparent)]"
        aria-hidden="true"
      >
        <defs>
          <pattern
            id="e813992c-7d03-4cc4-a2bd-151760b470a0"
            width="200"
            height="200"
            x="50%"
            y="-1"
            patternUnits="userSpaceOnUse"
          >
            <path d="M100 200V.5M.5 .5H200" fill="none" />
          </pattern>
        </defs>
        <svg x="50%" y="-1" class="overflow-visible fill-gray-100">
          <path
            d="M-100.5 0h201v201h-201Z M699.5 0h201v201h-201Z M499.5 400h201v201h-201Z M-300.5 600h201v201h-201Z"
            stroke-width="0"
          />
        </svg>
        <rect
          width="100%"
          height="100%"
          stroke-width="0"
          fill="url(#e813992c-7d03-4cc4-a2bd-151760b470a0)"
        />
      </svg>
    </div>

    <!--
		  <div class="fixed inset-x-0 top-1/2 -z-10 -translate-y-1/2 transform-gpu overflow-hidden opacity-30 blur-3xl" aria-hidden="true">
			 <div class="ml-[max(50%,38rem)] aspect-[1313/771] w-[82.0625rem] bg-gradient-to-tr from-[#ff80b5] to-[#9089fc]" style="clip-path: polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)"></div>
		  </div>
		  
		  <div class="fixed inset-x-0 top-0 -z-10 flex transform-gpu overflow-hidden pt-8 opacity-25 blur-3xl xl:justify-end" aria-hidden="true">
			 <div class="ml-[-22rem] aspect-[1313/771] w-[82.0625rem] flex-none origin-top-right rotate-[30deg] bg-gradient-to-tr from-[#ff80b5] to-[#9089fc] xl:ml-0 xl:mr-[calc(50%-12rem)]" style="clip-path: polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)"></div>
		  </div>
		  -->
  </main>

  <div
    class="fixed inset-x-0 -bottom-3 -z-10 transform-gpu overflow-hidden px-36 blur-3xl"
    aria-hidden="true"
  >
    <div
      class="mx-auto aspect-[1155/678] w-[72.1875rem] bg-gradient-to-tr from-[#ff80b5] to-[#9089fc] opacity-30"
      style="
        clip-path: polygon(
          74.1% 44.1%,
          100% 61.6%,
          97.5% 26.9%,
          85.5% 0.1%,
          80.7% 2%,
          72.5% 32.5%,
          60.2% 62.4%,
          52.4% 68.1%,
          47.5% 58.3%,
          45.2% 34.5%,
          27.5% 76.7%,
          0.1% 64.9%,
          17.9% 100%,
          27.6% 76.8%,
          76.1% 97.7%,
          74.1% 44.1%
        );
      "
    ></div>
  </div>
  <div class="flex-1 space-y-4 py-8 px-3 sm:px-8 pt-6">
    <div class="flex mt-20 items-center justify-between space-y-2">
      <h2 class="text-3xl font-bold tracking-tight">Terms of Services</h2>
    </div>
  <div class="px-10 sm:px-14 lg:px-20">
    <h1 class="font-semibold text-sm">
    These Terms of Service ("Terms") govern your access to and use of DB-Tools (the "Service"), operated by Simple.Company .

By accessing or using the Service, you agree to be bound by these Terms. If you disagree with any part of the terms, then you may not access the Service.
</h1>
<p class="text-xl font-semibold text-start py-3 underline underline-offset-2">
Content
</p>
Our Service allows you to post, link, store, share, and otherwise make available certain information, text, graphics, videos, or other material ("Content"). You are responsible for the Content that you post on or through the Service, including its legality, reliability, and appropriateness.

By posting Content on or through the Service, you grant us the right and license to use, modify, publicly perform, publicly display, reproduce, and distribute such Content on and through the Service.

You retain any and all of your rights to any Content you submit, post, or display on or through the Service and you are responsible for protecting those rights. You agree that this license includes the right for us to make your Content available to other users of the Service, who may also use your Content subject to these Terms.
<p class="text-xl font-semibold text-start py-3 underline underline-offset-2">
Accounts
</p>
When you create an account with us, you must provide us information that is accurate, complete, and current at all times. Failure to do so constitutes a breach of the Terms, which may result in immediate termination of your account on our Service.

You are responsible for safeguarding the password that you use to access the Service and for any activities or actions under your password, whether your password is with our Service or a third-party service.

You agree not to disclose your password to any third party. You must notify us immediately upon becoming aware of any breach of security or unauthorized use of your account.
<p class="text-xl font-semibold text-start py-3 underline underline-offset-2">
Links To Other Web Sites
</p>
Our Service may contain links to third-party web sites or services that are not owned or controlled by [Your Company Name].

[Your Company Name] has no control over, and assumes no responsibility for, the content, privacy policies, or practices of any third-party web sites or services. You further acknowledge and agree that [Your Company Name] shall not be responsible or liable, directly or indirectly, for any damage or loss caused or alleged to be caused by or in connection with use of or reliance on any such content, goods, or services available on or through any such web sites or services.

We strongly advise you to read the terms and conditions and privacy policies of any third-party web sites or services that you visit.
<p class="text-xl font-semibold text-start py-3 underline underline-offset-2">
Termination
</p>
We may terminate or suspend access to our Service immediately, without prior notice or liability, for any reason whatsoever, including without limitation if you breach the Terms.

All provisions of the Terms which by their nature should survive termination shall survive termination, including, without limitation, ownership provisions, warranty disclaimers, indemnity, and limitations of liability.
<p class="text-xl font-semibold text-start py-3 underline underline-offset-2">
Changes
</p>
We reserve the right, at our sole discretion, to modify or replace these Terms at any time. If a revision is material, we will try to provide at least 30 days' notice prior to any new terms taking effect. What constitutes a material change will be determined at our sole discretion.

By continuing to access or use our Service after those revisions become effective, you agree to be bound by the revised terms. If you do not agree to the new terms, please stop using the Service.
<p class="text-xl font-semibold text-start py-3 underline underline-offset-2">
Contact Us
</p>
If you have any questions about these Terms, please <nuxt-link to="/contact" class="text-blue-600 font-semibold"> contact us.</nuxt-link>
  </div>
  </div>
</template>

<script lang="ts" setup>
const currentApp = ref('makemydb.com')

watch(currentApp, () => {
  if (currentApp.value == 'sitemap.so') {
    navigateTo('https://sitemap.so', { external: true })
  } else if (currentApp.value == 'makemyjson.com') {
    navigateTo('https://makemyjson.com', { external: true })
  }
})
onMounted(() => {
  useUserStore().showLogin = false
})
definePageMeta({
  layout: 'custom',
  colorMode: 'light',
})
</script>

<style>

</style>

