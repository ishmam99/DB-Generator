<template >
  <div class="antialiased ">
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

  <div class="mx-auto max-w-screen-xl">
    <div class="grid grid-cols-3 gap-4 justify-between items-start px-4">
      <!-- Left column -->
      <!-- <div class="w-full col-span-2 pr-0 lg:pr-8 py-24 mx-4 px-8 bg-white border shadow-xl rounded-b-xl"> -->
      <div class="w-full lg:col-span-2 col-span-3 py-16 lg:py-24">
        <section   id="hero" class="mx-auto max-w-3xl lg:mx-0 lg:flex-shrink-0 lg:pt-8">
          <h1
          
            class="mt-28 lg:mt-10 text-3xl lg:text-6xl font-extrabold tracking-tight leading-tight text-gray-900"
          >
            Create Database Schemas With AI
          </h1>
          <p
            class="mt-6 text-xl lg:text-2xl leading-relaxed text-gray-600 font-medium"
          >
            Our editor is your canvas, and your schema is the masterpiece. Name
            your first table and hit 'Add'. Seriously, it’s that simple. No need
            for the command line blues or tangled code.
          </p>

          <div class="video__source video-zoom w-full mt-8">
            <!-- <video
              class="w-full"
              poster="https://d2biiyjlsh52uh.cloudfront.net/once/campfire-walkthrough.webp"
              src="https://d2biiyjlsh52uh.cloudfront.net/once/campfire-walkthrough.mp4"
              width="1920"
              height="1080"
              preload="metadata"
              crossorigin=""
              playsinline=""
            >
              <track
                src="https://d2biiyjlsh52uh.cloudfront.net/once/campfire-walkthrough-en.vtt"
                kind="captions"
                label="English"
                srclang="en"
                default=""
              />
            </video> -->
             <img
              class="w-full"
              alt="Campfire Walkthrough" 
              src="https://d2biiyjlsh52uh.cloudfront.net/once/campfire-walkthrough.webp"
             loading="lazy"
              width="1920"
              height="1080"
             
           
              />
           
            <button aria-label="Campfire Walkthrough"></button>
          </div>

          <h3 class="text-2xl lg:text-4xl font-bold mt-8 lg:mt-12">
            What is MakeMyDB?
          </h3>
          <p class="mt-6 text-xl leading-relaxed text-gray-600 font-medium">
            It's your AI-powered sidekick in the world of database design.
            Imagine having a brilliant database architect at your fingertips,
            ready to craft elegant schemas at the speed of thought. That's
            makemydb.com for you!
          </p>

          <h3 class="text-2xl lg:text-4xl font-bold mt-12">
            Why do you need MakeMyDB?
          </h3>
          <p class="mt-6 text-xl leading-relaxed text-gray-600 font-medium">
            Because life's too short for clunky database tools! We've combined
            cutting-edge AI with a user-friendly interface to make database
            design as easy as ordering your favorite latte. Whether you're a
            seasoned pro or a curious newbie, makemydb.com speaks your language.
          </p>

          <!--
			<div class="gradient-divider w-full h-px max-w-6xl mx-auto my-20"
				  style="background-image: linear-gradient(90deg, rgba(149, 131, 198, 0) 1.46%, rgba(149, 131, 198, 0.6) 40.83%, rgba(149, 131, 198, 0.3) 65.57%, rgba(149, 131, 198, 0) 107.92%);">
			 </div>
			 -->

          <h3 class="text-2xl lg:text-4xl font-bold mt-12 mb-6">
            How does it work?
          </h3>

          <div class="flex flex-wrap mb-6 lg:mb-12">
            <div class="w-full p-3">
              <div class="flex flex-wrap">
                <div class="w-auto p-4 -z-10">
                  <div
                    class="relative mb-3 w-12 h-12 lg:w-16 lg:h-16 text-xl lg:text-2xl text-blue-600 font-bold border border-blue-600 rounded-full"
                  >
                    <span
                      class="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
                      >1</span
                    >
                  </div>
                </div>
                <div class="flex-1 p-4">
                  <div class="max-w-lg">
                    <h3
                      class="mb-3 text-xl lg:text-2xl font-semibold leading-normal"
                    >
                      Name Your Table
                    </h3>
                    <p
                      class="text-gray-600 font-medium leading-relaxed text-lg"
                    >
                      Start your database journey by simply entering the name of
                      your first table. It's that easy to begin crafting your
                      schema.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div class="w-full p-3">
              <div class="flex flex-wrap">
                <div class="w-auto p-4 -z-10">
                  <div
                    class="relative mb-3 w-12 h-12 lg:w-16 lg:h-16 text-xl lg:text-2xl text-blue-600 font-bold border border-blue-600 rounded-full"
                  >
                    <span
                      class="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
                      >2</span
                    >
                  </div>
                </div>
                <div class="flex-1 p-4">
                  <div class="max-w-lg">
                    <h3
                      class="mb-3 text-xl lg:text-2xl font-semibold leading-normal"
                    >
                      AI Suggestions
                    </h3>
                    <p
                      class="text-gray-600 font-medium leading-relaxed text-lg"
                    >
                      Our AI brain analyzes your input and suggests optimal
                      structures and relationships, doing the heavy lifting for
                      you.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div class="w-full p-3">
              <div class="flex flex-wrap">
                <div class="w-auto p-4 -z-10">
                  <div
                    class="relative mb-3 w-12 h-12 lg:w-16 lg:h-16 text-xl lg:text-2xl text-blue-600 font-bold border border-blue-600 rounded-full"
                  >
                    <span
                      class="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
                      >3</span
                    >
                  </div>
                </div>
                <div class="flex-1 p-4">
                  <div class="max-w-lg">
                    <h3
                      class="mb-3 text-xl lg:text-2xl font-semibold leading-normal"
                    >
                      Customize Your Schema
                    </h3>
                    <p
                      class="text-gray-600 font-medium leading-relaxed text-lg"
                    >
                      Fine-tune your database structure with a few clicks. Add,
                      modify, or remove elements as needed, all on our intuitive
                      canvas.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <p
            class="mt-2 lg:mt-6 text-xl leading-relaxed text-gray-600 font-medium"
          >
            You're the maestro, conducting a symphony of data with ease. Let our
            AI handle the heavy lifting while you focus on creating the perfect
            database structure for your needs.
          </p>

          <h3 id="features" class="text-2xl lg:text-4xl font-bold mt-12">
            Little more about MakeMyDB:
          </h3>

          <!--
				<p class="mt-8 text-xl leading-relaxed text-gray-600 font-medium"><span class="text-gray-900 font-bold">🧠 AI-Powered Genius:</span> Our artificial intelligence isn't just smart; it's database-design-savvy. It learns from the best practices in the industry to suggest schemas that would make even the most seasoned database administrators nod in approval.</p>
				
				<p class="mt-8 text-xl leading-relaxed text-gray-600 font-medium"><span class="text-gray-900 font-bold">🎨 Design that Delights:</span> Who says databases can't be beautiful? Assign colors to your tables, add notes, and create a schema that's as visually appealing as it is functional. It's your data canvas – paint it your way!</p>
				
				<p class="mt-8 text-xl leading-relaxed text-gray-600 font-medium"><span class="text-gray-900 font-bold">🔧 Flexibility at Your Fingertips:</span> From VARCHAR to BOOLEAN, we've got all the data types you need. Add, modify, or remove columns with the ease of a pro. Your database, your rules.</p>
								
				<p class="mt-8 text-xl leading-relaxed text-gray-600 font-medium"><span class="text-gray-900 font-bold">🤝 Collaboration That Feels Like Magic:</span> Share, edit, and create together seamlessly real-time on a shared canvas. Watch as ideas flow, schemas evolve, and your project takes shape before your eyes. Because great schemas are built on great teamwork.</p>
				
				<p class="mt-8 text-xl leading-relaxed text-gray-600 font-medium"><span class="text-gray-900 font-bold">💼 Project Management, Simplified:</span> Save your progress, export your work, and pick up right where you left off. Your projects, always at your fingertips.</p>
								
				<p class="mt-8 text-xl leading-relaxed text-gray-600 font-medium"><span class="text-gray-900 font-bold">💡 From Concept to Reality in Minutes:</span> You're a startup founder with a game-changing app idea. In less time than it takes to grab a coffee, you've mapped out your entire db schema with us. Your idea becomes a tangible, shareable blueprint, ready to impress investors and guide your dev team.</p>

				<p class="mt-8 text-xl leading-relaxed text-gray-600 font-medium"><span class="text-gray-900 font-bold">🌐 Speak Your Schema's Language:</span> Whether you're team DBML, SQL, or anything in between, we've got you covered. Import your existing schemas or export your masterpiece in your preferred format. Your data, your language – we're fluent in them all.</p> 
				-->
          <div class="grid grid-cols-1 md:grid-cols-2 gap-2 lg:gap-8 mt-6">
            <div class="pl-0 p-6">
              <img
                src="https://picsum.photos/200/300"
                alt="AI-Powered Schema Generation"  loading="lazy"
                class="w-full h-48 object-cover rounded-lg mb-4"
              />
              <h4 class="text-xl lg:text-2xl font-bold mb-2">
                🧠 AI-Powered Schema Generation
              </h4>
              <p class="text-lg text-gray-600">
                One click and our AI drafts a new table or entire database. It's
                like having a data wizard in your pocket.
              </p>
            </div>

            <div class="pl-0 p-6">
              <img
                src="https://picsum.photos/201/300"
                alt="User-Friendly Interface"  loading="lazy"
                class="w-full h-48 object-cover rounded-lg mb-4"
              />
              <h4 class="text-xl lg:text-2xl font-bold mb-2">
                🖱️ User-Friendly Interface
              </h4>
              <p class="text-lg text-gray-600">
                Add columns, define relationships, or tweak tables with ease.
                Design like a pro, even as a beginner.
              </p>
            </div>

            <div class="pl-0 p-6">
              <img
                src="https://picsum.photos/202/300"
                alt="Quick Start"  loading="lazy"
                class="w-full h-48 object-cover rounded-lg mb-4"
              />
              <h4 class="text-xl lg:text-2xl font-bold mb-2">🚀 Quick Start</h4>
              <p class="text-lg text-gray-600">
                Name your first table and hit 'Add'. No command line blues or
                tangled code. It's that simple.
              </p>
            </div>

            <div class="pl-0 p-6">
              <img
                src="https://picsum.photos/203/300"
                alt="Customizable Design"  loading="lazy"
                class="w-full h-48 object-cover rounded-lg mb-4"
              />
              <h4 class="text-xl lg:text-2xl font-bold mb-2">
                🎨 Customizable Design
              </h4>
              <p class="text-lg text-gray-600">
                Add columns, notes, and assign colors to your tables. Make your
                database both organized and visually appealing.
              </p>
            </div>

            <div class="pl-0 p-6">
              <img
                src="https://picsum.photos/204/300"
                alt="Flexible Data Types"  loading="lazy"
                class="w-full h-48 object-cover rounded-lg mb-4"
              />
              <h4 class="text-xl lg:text-2xl font-bold mb-2">
                🔧 Flexible Data Types
              </h4>
              <p class="text-lg text-gray-600">
                From VARCHAR to BOOLEAN, we've got all the data types you need.
                Your database, your rules.
              </p>
            </div>

            <div class="pl-0 p-6">
              <img
                src="https://picsum.photos/205/300"
                alt="Multi-Format Support"  loading="lazy"
                class="w-full h-48 object-cover rounded-lg mb-4"
              />
              <h4 class="text-xl lg:text-2xl font-bold mb-2">
                🌐 Multi-Format Support
              </h4>
              <p class="text-lg text-gray-600">
                Import and export in DBML, SQL, and more. We're compatible with
                your preferred format.
              </p>
            </div>

            <div class="pl-0 p-6">
              <img
                src="https://picsum.photos/206/300"
                alt="Project Management"  loading="lazy"
                class="w-full h-48 object-cover rounded-lg mb-4"
              />
              <h4 class="text-xl lg:text-2xl font-bold mb-2">
                💼 Project Management
              </h4>
              <p class="text-lg text-gray-600">
                Save progress, export schemas, and import when needed. Flexible
                management for your database projects.
              </p>
            </div>

            <div class="pl-0 p-6">
              <img
                src="https://picsum.photos/207/300"
                alt="Collaboration-Friendly"  loading="lazy"
                class="w-full h-48 object-cover rounded-lg mb-4"
              />
              <h4 class="text-xl lg:text-2xl font-bold mb-2">
                🤝 Collaboration-Friendly
              </h4>
              <p class="text-lg text-gray-600">
                Multi-user experience for team projects. Share the workload,
                share the glory of database design.
              </p>
            </div>
          </div>

          <h3 class="text-2xl lg:text-4xl font-bold mt-12">
            MakeMyDB vs. Traditional Database Design
          </h3>

          <div class="mt-8 mb-8 overflow-x-auto rounded-lg shadow-lg">
            <table class="min-w-full bg-white">
              <thead class="bg-gray-100 border-b rounded-lg">
                <tr>
                  <th
                    class="py-4 px-6 text-left text-xl font-bold text-gray-800"
                  >
                    Traditional Methods
                  </th>
                  <th
                    class="py-4 px-6 text-left text-xl font-bold text-gray-800"
                  >
                    MakeMyDB Approach
                  </th>
                </tr>
              </thead>
              <tbody class="divide-y divide-gray-200">
                <tr>
                  <td class="py-4 px-6 text-xl text-gray-600">
                    Complex command-line interfaces
                  </td>
                  <td class="py-4 px-6 text-xl text-gray-600">
                    Intuitive visual canvas
                  </td>
                </tr>
                <tr>
                  <td class="py-4 px-6 text-xl text-gray-600">
                    Steep learning curve
                  </td>
                  <td class="py-4 px-6 text-xl text-gray-600">
                    AI-powered suggestions
                  </td>
                </tr>
                <tr>
                  <td class="py-4 px-6 text-xl text-gray-600">
                    Time-consuming manual processes
                  </td>
                  <td class="py-4 px-6 text-xl text-gray-600">
                    Rapid design and iteration
                  </td>
                </tr>
                <tr>
                  <td class="py-4 px-6 text-xl text-gray-600">
                    Prone to syntax errors
                  </td>
                  <td class="py-4 px-6 text-xl text-gray-600">
                    Error prevention built-in
                  </td>
                </tr>
                <tr>
                  <td class="py-4 px-6 text-xl text-gray-600">
                    Limited visual representation
                  </td>
                  <td class="py-4 px-6 text-xl text-gray-600">
                    Clear, shareable visualizations
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <p
            class="mt-8 text-xl leading-relaxed text-gray-600 font-medium mb-16"
          >
            With MakeMyDB, you're not just designing databases faster - you're
            designing them better. Our approach combines the best of human
            creativity with AI precision, all in a visual environment that makes
            complex relationships clear at a glance. Say goodbye to the
            headaches of traditional methods and hello to the future of database
            design.
          </p>

          <h3 id="pricing" class="text-2xl lg:text-3xl font-bold mt-8 lg:mt-12">
            Ready to transform your database design process?
          </h3>

          <p class="mt-6 text-xl leading-relaxed text-gray-600 font-medium">
            Choose the plan that fits your needs:
          </p>

          <div
            v-if="pricings"
            class="mx-auto grid max-w-lg grid-cols-1 items-center gap-y-6 mt-12 mb-8 sm:gap-y-0 lg:max-w-4xl lg:grid-cols-2"
          >
            <div
              class="rounded-3xl bg-white p-8 shadow-2xl ring-1 ring-gray-900/10 sm:p-10"
            >
              <h3
                id="tier-personal"
                class="text-base font-semibold leading-7 text-blue-600"
              >
                {{ pricings[0].name }}
              </h3>
              <p class="mt-4 flex items-baseline gap-x-2">
                <span class="text-5xl font-bold tracking-tight text-gray-900"
                  >${{ pricings[0].salePrice }}</span
                >
                <span class="text-base text-gray-500">/onetime</span>
              </p>
              <p class="mt-6 text-lg leading-7 text-gray-600">
                The perfect plan if you're just getting started with our
                product.
              </p>
              <ul
                role="list"
                class="mt-6 space-y-3 text-lg leading-6 text-gray-600"
              >
                <li class="flex gap-x-3">
                  <svg
                    class="h-6 w-5 flex-none text-blue-600"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      fill-rule="evenodd"
                      d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z"
                      clip-rule="evenodd"
                    />
                  </svg>
                  Unlimited Projects
                </li>
                <li class="flex gap-x-3">
                  <svg
                    class="h-6 w-5 flex-none text-blue-600"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      fill-rule="evenodd"
                      d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z"
                      clip-rule="evenodd"
                    />
                  </svg>
                  Unlimited Schemas
                </li>
                <li class="flex gap-x-3">
                  <svg
                    class="h-6 w-5 flex-none text-blue-600"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      fill-rule="evenodd"
                      d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z"
                      clip-rule="evenodd"
                    />
                  </svg>
                  Import / Export
                </li>
                <li class="flex gap-x-3">
                  <svg
                    class="h-6 w-5 flex-none text-blue-600"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      fill-rule="evenodd"
                      d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z"
                      clip-rule="evenodd"
                    />
                  </svg>
                  Share Schemas With Anyone
                </li>
              </ul>
              <div class="flex w-full mt-4">
                <button
                  @click="openLemonCheckout(pricings[0])"
                  class="rounded-xl bg-gray-600 w-full mt-4 text-center px-8 py-4 text-xl font-semibold text-white shadow-sm hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 transition-all ease-in-out duration-300"
                >
                  Get Started
                </button>
              </div>
            </div>

            <div
              class="rounded-3xl bg-white/60 p-8 ring-1 ring-gray-900/10 sm:mx-8 sm:rounded-t-none sm:p-10 lg:mx-0 lg:rounded-bl-none lg:rounded-tr-3xl shadow-2xl lg:shadow-none"
            >
              <h3
                id="tier-team"
                class="text-base font-semibold leading-7 text-blue-600"
              >
                {{ pricings[1].name }}
              </h3>
              <p class="mt-4 flex items-baseline gap-x-2">
                <span class="text-5xl font-bold tracking-tight text-gray-900"
                  >${{ pricings[1].salePrice }}</span
                >
                <span class="text-base text-gray-500">/onetime</span>
              </p>
              <p class="mt-6 text-lg leading-7 text-gray-600">
                Everything from Personal plan +
              </p>

              <ul
                role="list"
                class="mt-6 space-y-3 text-lg leading-6 text-gray-600"
              >
                <li class="flex gap-x-3">
                  <svg
                    class="h-6 w-5 flex-none text-blue-600"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      fill-rule="evenodd"
                      d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z"
                      clip-rule="evenodd"
                    />
                  </svg>
                  5 Team Members
                </li>
                <li class="flex gap-x-3">
                  <svg
                    class="h-6 w-5 flex-none text-blue-600"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      fill-rule="evenodd"
                      d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z"
                      clip-rule="evenodd"
                    />
                  </svg>
                  Collaboration Mode
                </li>
              </ul>

              <div class="flex w-full mt-4">
                <button
                  @click="openLemonCheckout(pricings[1])"
                  class="rounded-xl bg-blue-600 w-full mt-4 text-center px-8 py-4 text-xl font-semibold text-white shadow-sm hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 transition-all ease-in-out duration-300"
                >
                  Get Started
                </button>
              </div>
            </div>
          </div>

          <div class="mt-8 px-4 text-left">
            <p class="text-base mb-2 text-gray-600">
              Enjoy a full refund within 7 days if not satisfied.
            </p>
            <p class="text-sm text-gray-600 leading-relaxed">
              Before getting started, please review our
              <a
                href="/terms"
                class="text-blue-600 hover:text-blue-800 underline"
                >Terms of Service</a
              >,
              <a
                href="/privacy"
                class="text-blue-600 hover:text-blue-800 underline"
                >Privacy Policy</a
              >, and
              <a href="#faq" class="text-blue-600 hover:text-blue-800 underline"
                >FAQs</a
              >.
            </p>
          </div>

          <!--
					 <div class="gradient-divider w-full h-px max-w-6xl mx-auto my-20"
							style="background-image: linear-gradient(90deg, rgba(149, 131, 198, 0) 1.46%, rgba(149, 131, 198, 0.6) 40.83%, rgba(149, 131, 198, 0.3) 65.57%, rgba(149, 131, 198, 0) 107.92%);">
					  </div> -->

          <h3 id="faq" class="text-2xl lg:text-4xl font-bold mt-12 lg:mt-24">
            FAQs:
          </h3>

          <p
            class="mt-6 lg:mt-12 text-xl lg:text-2xl leading-relaxed text-gray-900 font-medium"
          >
            <b>Q: Do I need to be a database expert to use makemydb.com?</b>
          </p>
          <p
            class="mt-3 text-lg lg:text-xl leading-relaxed text-gray-600 font-medium"
          >
            A: Not at all! Our AI guide and user-friendly interface make
            database design accessible to everyone, from novices to ninjas.
          </p>

          <p
            class="mt-6 lg:mt-12 text-xl lg:text-2xl leading-relaxed text-gray-900 font-medium"
          >
            <b>Q: Can I import my existing database schemas?</b>
          </p>
          <p
            class="mt-3 text-lg lg:text-xl leading-relaxed text-gray-600 font-medium"
          >
            A: Absolutely! We support various formats including DBML and SQL.
            Your existing work is welcome here.
          </p>

          <p
            class="mt-6 lg:mt-12 text-xl lg:text-2xl leading-relaxed text-gray-900 font-medium"
          >
            <b>Q: Is there a limit to how many projects I can create?</b>
          </p>
          <p
            class="mt-3 text-lg lg:text-xl leading-relaxed text-gray-600 font-medium"
          >
            A: Nope! Both our Personal and Team plans offer unlimited projects.
            Dream big, design bigger!
          </p>

          <p
            class="mt-6 lg:mt-12 text-xl lg:text-2xl leading-relaxed text-gray-900 font-medium"
          >
            <b>Q: How does the collaboration feature work in the Team plan?</b>
          </p>
          <p
            class="mt-3 text-lg lg:text-xl leading-relaxed text-gray-600 font-medium"
          >
            A: It's seamless! Up to 5 team members can work on projects
            simultaneously, with real-time updates and easy sharing.
          </p>

          <p
            class="mt-6 lg:mt-12 text-xl lg:text-2xl leading-relaxed text-gray-900 font-medium"
          >
            <b>Q: Can I export my schemas to use in other tools?</b>
          </p>
          <p
            class="mt-3 text-lg lg:text-xl leading-relaxed text-gray-600 font-medium"
          >
            A: You bet! Export your work in various formats and take your schema
            wherever you need it.
          </p>

          <p
            class="mt-12 text-lg lg:text-xl leading-relaxed text-gray-500 font-medium italic bg-white rounded-xl px-8 py-8 shadow-lg"
          >
            Don't let database design be the bottleneck in your project anymore.
            With makemydb.com, you're not just creating a database – you're
            crafting the backbone of your next big idea, with AI as your
            co-pilot. <br />
            <a
              class="text-blue-600 hover:text-blue-800 font-semibold text-right mt-4 flex w-full justify-end items-center gap-2"
              href=""
            >
              Go Get a Lifetime deal
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="2"
                stroke="currentColor"
                class="size-6"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M17.25 8.25 21 12m0 0-3.75 3.75M21 12H3"
                />
              </svg>
            </a>
          </p>

          <div class="mx-auto w-full my-12 lg:my-24">
            <h2
              class="text-xl lg:text-2xl font-semibold leading-8 text-gray-900"
            >
              Trusted by the world’s most innovative teams
            </h2>
            <div
              class="mx-auto mt-10 grid grid-cols-3 lg:grid-cols-5 items-center gap-8"
            >
              <img
                class="h-8 lg:h-16"
                src="~/assets/img/json.png"
                alt="Transistor"  loading="lazy"
              />
              <img
                class="h-8 lg:h-16"
                src="~/assets/img/sql.png"
                alt="Reform"  loading="lazy"
              />
              <img
                class="h-8 lg:h-16"
                src="~/assets/img/dbml.png"
                alt="Tuple"  loading="lazy"
              />
              <img
                class="h-8 lg:h-16"
                src="~/assets/img/mysql.svg"
                alt="SavvyCal"  loading="lazy"
              />
              <img
                class="h-8 lg:h-16"
                src="~/assets/img/postgres.png"
                alt="SavvyCal"  loading="lazy"
              />
            </div>
          </div>

          <div class="mx-auto mt-12 lg:mt-24 pb-12 lg:pb-24">
            <h2
              class="text-xl lg:text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl"
            >
              Ready to revolutionize your database design process?
            </h2>
            <p
              class="mt-3 text-xl leading-relaxed text-gray-600 font-medium italic"
            >
              Just enter the name of your first table and let the journey begin.
              Sign up for the full adventure, and unlock the treasure trove of
              features waiting for you. Crafting databases has never been this
              friendly or this fun!
            </p>
            <div
              class="mt-12 flex items-center gap-x-6 justify-center lg:justify-start"
            >
              <a
                href="#"
                class="flex flex-row gap-4 rounded-xl bg-blue-500 px-6 lg:px-12 py-4 lg:py-6 text-xl lg:text-2xl font-semibold text-white shadow-sm hover:bg-blue-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                >Get a lifetime deal & start using it</a
              >
            </div>
          </div>

          <div
            id="login-mobile-form"
            ref="loginForm"
            class="w-full z-10 sticky top-0 lg:hidden"
          >
            <div
              class="bg-white text-gray-600 border-0 border-r border-l border-b shadow-2xl rounded-b-xl"
            >
              <div class="mt-4 p-3">
                <div class="px-6 py-4">
                  <h4 class="font-bold text-2xl mb-6">Login to Your Account</h4>
                  <form id="login-form" @submit.prevent="">
                    <div class="mb-4">
                      <p
                        v-if="showError"
                        class="text-red-500 font-semibold text-sm"
                      >
                        {{ errorMessage }}
                      </p>
                      <label
                        for="email"
                        class="block text-sm font-medium text-gray-700"
                        >Email</label
                      >
                      <input
                        type="email"
                        v-model="email"
                        :disabled="emailDis"
                        name="email"
                        id="email"
                        @click="showError = false"
                        class="block w-full rounded-md border-0 py-4 px-4 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 text-xl mt-1 leading-relaxed"
                      />
                    </div>
                    <div v-if="isSignUp" class="mb-4">
                      <label
                        for="first_name"
                        class="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
                        >First Name</label
                      >
                      <input
                        type="text"
                        v-model="first_name"
                        name="first_name"
                        id="first_name"
                        class="bg-gray-50 border border-gray-300 text-gray-900 sm:text-lg rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                        placeholder="first name"
                        required=""
                      />
                      <label
                        for="last_name"
                        class="block mb-2 text-sm font-medium text-gray-900 mt-1 dark:text-white"
                        >Last Name</label
                      >
                      <input
                        type="text"
                        v-model="last_name"
                        name="last_name"
                        id="last_name"
                        class="bg-gray-50 border border-gray-300 text-gray-900 sm:text-lg rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                        placeholder="last name"
                        required=""
                      />
                    </div>
                    <div
                      v-if="!showOTP"
                      class="relative flex justify-center text-xs uppercase"
                    >
                      <span
                        class="bg-background px-2 py-3 text-muted-foreground"
                      >
                        Or continue with
                      </span>
                    </div>
                    <div v-if="needPass">
                      <input
                        @click="showError = false"
                        type="password"
                        v-model="password"
                        name="password"
                        id="password"
                        placeholder="••••••••"
                        class="bg-gray-50 border border-gray-300 text-gray-900 sm:text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                        :class="showError ? 'border-red-500' : ''"
                        required=""
                      />
                    </div>

                    <div class="flex justify-center items-center space-x-2" v-if="showOTP && !showError">
                      <input
                        v-for="(digit, index) in 6"
                        :key="index"
                        class="otp-input2 w-12 h-12 border-2 border-gray-300 text-center text-lg rounded-md focus:outline-none focus:border-blue-500"
                        v-model="otpDigits[index]"
                        @input="handleInput(index)"
                        @keydown="handleBackspace($event, index)"
                        maxlength="1"
                        :autofocus="index === 0"
                        type="text"
                      />
                    </div>
                    <button
                      type="button"
                      id="get-otp"
                      class="w-full flex justify-center items-center bg-blue-500 text-white py-3 px-4 rounded-md shadow hover:bg-blue-600 text-lg font-semibold transition-all duration-300 ease-in-out"
                      v-if="!emailDis"
                      @click="checkEmail"
                    >
                      <Loader2
                        v-if="loggedIn2"
                        class="mr-2 h-4 w-4 animate-spin"
                      />
                      Get OTP
                    </button>
                    <div
                      id="otp-form"
                      class="mt-6"
                      v-if="!isSignUp && emailDis"
                    >
                      <button
                        type="button"
                        id="verify-otp"
                        class="w-full bg-green-500 flex justify-center items-center text-white py-3 px-4 rounded-md shadow hover:bg-green-600 text-lg font-semibold transition-all duration-300 ease-in-out"
                        :disabled="loggedIn"
                        @click="login()"
                      >
                        <Loader2
                          v-if="loggedIn"
                          class="mr-2 h-4 w-4 animate-spin"
                        />
                        Verify OTP
                      </button>
                    </div>
                    <button
                      :disabled="loggedIn"
                      class="w-full flex justify-center items-center bg-blue-500 text-white py-3 px-4 rounded-md shadow hover:bg-blue-600 text-lg font-semibold transition-all duration-300 ease-in-out"
                      v-else-if="isSignUp"
                      type="button"
                      @click="signUp()"
                    >
                      <Loader2
                        v-if="loggedIn"
                        class="mr-2 h-4 w-4 animate-spin"
                      />
                      Sign Up with Email
                    </button>
                    <button
                      type="button"
                      id="google-signin"
                      class="w-full mt-4 bg-white text-gray-700 py-3 px-4 border border-gray-300 rounded-md shadow hover:bg-gray-50 text-lg font-semibold transition-all duration-300 ease-in-out flex items-center justify-center"
                      v-if="!showOTP"
                      variant="outline"
                      @click="signInWithOAuth(), (loggedInO = true)"
                      :disabled="loggedInO"
                    >
                      <Loader2
                        v-if="loggedInO"
                        class="mr-2 h-4 w-4 text-gray-600 animate-spin"
                      />
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        class="mr-2 h-4 w-4"
                        fill="rgba(64,126,240,1)"
                      >
                        <path
                          d="M3.06364 7.50914C4.70909 4.24092 8.09084 2 12 2C14.6954 2 16.959 2.99095 18.6909 4.60455L15.8227 7.47274C14.7864 6.48185 13.4681 5.97727 12 5.97727C9.39542 5.97727 7.19084 7.73637 6.40455 10.1C6.2045 10.7 6.09086 11.3409 6.09086 12C6.09086 12.6591 6.2045 13.3 6.40455 13.9C7.19084 16.2636 9.39542 18.0227 12 18.0227C13.3454 18.0227 14.4909 17.6682 15.3864 17.0682C16.4454 16.3591 17.15 15.3 17.3818 14.05H12V10.1818H21.4181C21.5364 10.8363 21.6 11.5182 21.6 12.2273C21.6 15.2727 20.5091 17.8363 18.6181 19.5773C16.9636 21.1046 14.7 22 12 22C8.09084 22 4.70909 19.7591 3.06364 16.4909C2.38638 15.1409 2 13.6136 2 12C2 10.3864 2.38638 8.85911 3.06364 7.50914Z"
                        ></path>
                      </svg>
                      Sign in with Google
                    </button>
                  </form>

                  <!-- <button
                @click="showLogin = false"
                class="w-full mt-4 bg-gray-200 text-gray-700 py-3 px-4 rounded-md shadow hover:bg-gray-300 text-lg font-semibold transition-all duration-300 ease-in-out"
              >
                Show Pricing
              </button> -->
                </div>
                <!-- <div class="px-6 py-4">
									 <h4 class="font-bold text-2xl mb-6">Login to Your Account</h4>
									 <form id="login-form">
										  <div class="mb-4">
												<label for="email" class="block text-sm font-medium text-gray-700">Email</label>
												<input type="email" id="email" name="email" class="block w-full rounded-md border-0 py-4 px-4 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 text-xl mt-1 leading-relaxed">
										  </div>
										  <button type="button" id="get-otp" class="w-full bg-blue-500 text-white py-3 px-4 rounded-md shadow hover:bg-blue-600 text-lg font-semibold transition-all duration-300 ease-in-out">
												Get OTP
										  </button>
										  <div class="mt-4 text-center">
												<span class="text-sm">Or</span>
										  </div>
										  <button type="button" id="google-signin" class="w-full mt-4 bg-white text-gray-700 py-3 px-4 border border-gray-300 rounded-md shadow hover:bg-gray-50 text-lg font-semibold transition-all duration-300 ease-in-out flex items-center justify-center">
												<img src="google-logo.svg" alt="Google" class="h-5 w-5 mr-2">
												Sign in with Google
										  </button>
									 </form>
									 <div id="otp-form" class="mt-6 hidden">
										  <div class="mb-4">
												<label for="otp" class="block text-sm font-medium text-gray-700">Enter OTP</label>
												<input type="text" id="otp" name="otp" class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-300 focus:ring focus:ring-blue-200 focus:ring-opacity-50">
										  </div>
										  <button type="button" id="verify-otp" class="w-full bg-green-500 text-white py-3 px-4 rounded-md shadow hover:bg-green-600 text-lg font-semibold transition-all duration-300 ease-in-out">
												Verify OTP
										  </button>
									 </div>
								</div> -->
              </div>
            </div>

            <div class="mt-6 flex justify-center items-center space-x-8">
              <img
                src="~/assets/img/visa.svg"
                alt="Visa"  loading="lazy"
                class="h-8 opacity-50 hover:opacity-100 cursor-pointer transition-all duration-300 ease-in-out"
              />
              <img
                src="~/assets/img/mastercard.svg"
                alt="Mastercard"  loading="lazy"
                class="h-8 opacity-50 hover:opacity-100 cursor-pointer transition-all duration-300 ease-in-out"
              />
              <img
                src="~/assets/img/paypal.svg"
                alt="Paypal"  loading="lazy"
                class="h-8 opacity-50 hover:opacity-100 cursor-pointer transition-all duration-300 ease-in-out"
              />
              <img
                src="~/assets/img/lemonsqueezy.svg"
                alt="LemonSqueezy"  loading="lazy"
                class="h-8 opacity-50 hover:opacity-100 cursor-pointer transition-all duration-300 ease-in-out"
              />
            </div>

            <div class="mt-8 px-4 text-center">
              <p class="text-lg font-semibold mb-2 text-green-600">
                Buy with confidence.
              </p>
              <p class="text-base mb-2 text-gray-600">
                Enjoy a full refund within 7 days if not satisfied.
              </p>
              <p class="text-sm text-gray-600 leading-relaxed">
                Before getting started, please review our
                <a
                  href="/terms"
                  class="text-blue-600 hover:text-blue-800 underline"
                  >Terms of Service</a
                >,
                <a
                  href="/privacy"
                  class="text-blue-600 hover:text-blue-800 underline"
                  >Privacy Policy</a
                >, and
                <a
                  href="#faq"
                  class="text-blue-600 hover:text-blue-800 underline"
                  >FAQs</a
                >.
              </p>
            </div>

            <div class="p-6">
              <div id="testimonial-carousel" class="w-full p-8 relative">
                <div class="testimonial-slide md:max-w-xs mx-auto text-center">
                  <div class="flex justify-center mb-6 -m-1">
                    <div class="w-auto p-1">
                      <svg
                        width="24"
                        height="23"
                        viewbox="0 0 24 23"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M12 0L15.708 7.512L24 8.7168L18 14.5656L19.416 22.824L12 18.9264L4.584 22.824L6 14.5656L0 8.7168L8.292 7.512L12 0Z"
                          fill="#F59E0B"
                        ></path>
                      </svg>
                    </div>
                    <div class="w-auto p-1">
                      <svg
                        width="24"
                        height="23"
                        viewbox="0 0 24 23"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M12 0L15.708 7.512L24 8.7168L18 14.5656L19.416 22.824L12 18.9264L4.584 22.824L6 14.5656L0 8.7168L8.292 7.512L12 0Z"
                          fill="#F59E0B"
                        ></path>
                      </svg>
                    </div>
                    <div class="w-auto p-1">
                      <svg
                        width="24"
                        height="23"
                        viewbox="0 0 24 23"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M12 0L15.708 7.512L24 8.7168L18 14.5656L19.416 22.824L12 18.9264L4.584 22.824L6 14.5656L0 8.7168L8.292 7.512L12 0Z"
                          fill="#F59E0B"
                        ></path>
                      </svg>
                    </div>
                    <div class="w-auto p-1">
                      <svg
                        width="24"
                        height="23"
                        viewbox="0 0 24 23"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M12 0L15.708 7.512L24 8.7168L18 14.5656L19.416 22.824L12 18.9264L4.584 22.824L6 14.5656L0 8.7168L8.292 7.512L12 0Z"
                          fill="#F59E0B"
                        ></path>
                      </svg>
                    </div>
                    <div class="w-auto p-1">
                      <svg
                        width="24"
                        height="23"
                        viewbox="0 0 24 23"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M12 0L15.708 7.512L24 8.7168L18 14.5656L19.416 22.824L12 18.9264L4.584 22.824L6 14.5656L0 8.7168L8.292 7.512L12 0Z"
                          fill="#F59E0B"
                        ></path>
                      </svg>
                    </div>
                  </div>
                  <h3 class="mb-4 text-xl font-semibold leading-snug">
                    <span>"Exceptional Customer Service"</span>
                  </h3>
                  <p class="text-gray-600 font-medium">Forbes Magazine</p>
                </div>

                <div
                  class="testimonial-slide md:max-w-xs mx-auto text-center"
                  style="display: none"
                >
                  <div class="flex justify-center mb-6 -m-1">
                    <div class="w-auto p-1">
                      <svg
                        width="24"
                        height="23"
                        viewbox="0 0 24 23"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M12 0L15.708 7.512L24 8.7168L18 14.5656L19.416 22.824L12 18.9264L4.584 22.824L6 14.5656L0 8.7168L8.292 7.512L12 0Z"
                          fill="#F59E0B"
                        ></path>
                      </svg>
                    </div>
                    <div class="w-auto p-1">
                      <svg
                        width="24"
                        height="23"
                        viewbox="0 0 24 23"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M12 0L15.708 7.512L24 8.7168L18 14.5656L19.416 22.824L12 18.9264L4.584 22.824L6 14.5656L0 8.7168L8.292 7.512L12 0Z"
                          fill="#F59E0B"
                        ></path>
                      </svg>
                    </div>
                    <div class="w-auto p-1">
                      <svg
                        width="24"
                        height="23"
                        viewbox="0 0 24 23"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M12 0L15.708 7.512L24 8.7168L18 14.5656L19.416 22.824L12 18.9264L4.584 22.824L6 14.5656L0 8.7168L8.292 7.512L12 0Z"
                          fill="#F59E0B"
                        ></path>
                      </svg>
                    </div>
                    <div class="w-auto p-1">
                      <svg
                        width="24"
                        height="23"
                        viewbox="0 0 24 23"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M12 0L15.708 7.512L24 8.7168L18 14.5656L19.416 22.824L12 18.9264L4.584 22.824L6 14.5656L0 8.7168L8.292 7.512L12 0Z"
                          fill="#F59E0B"
                        ></path>
                      </svg>
                    </div>
                    <div class="w-auto p-1">
                      <svg
                        width="24"
                        height="23"
                        viewbox="0 0 24 23"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M12 0L15.708 7.512L24 8.7168L18 14.5656L19.416 22.824L12 18.9264L4.584 22.824L6 14.5656L0 8.7168L8.292 7.512L12 0Z"
                          fill="#F59E0B"
                        ></path>
                      </svg>
                    </div>
                  </div>
                  <h3 class="mb-4 text-xl font-semibold leading-snug">
                    <span>"Game-changing for our database design"</span>
                  </h3>
                  <p class="text-gray-600 font-medium">TechCrunch</p>
                </div>

                <div
                  class="testimonial-slide md:max-w-xs mx-auto text-center"
                  style="display: none"
                >
                  <div class="flex justify-center mb-6 -m-1">
                    <div class="w-auto p-1">
                      <svg
                        width="24"
                        height="23"
                        viewbox="0 0 24 23"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M12 0L15.708 7.512L24 8.7168L18 14.5656L19.416 22.824L12 18.9264L4.584 22.824L6 14.5656L0 8.7168L8.292 7.512L12 0Z"
                          fill="#F59E0B"
                        ></path>
                      </svg>
                    </div>
                    <div class="w-auto p-1">
                      <svg
                        width="24"
                        height="23"
                        viewbox="0 0 24 23"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M12 0L15.708 7.512L24 8.7168L18 14.5656L19.416 22.824L12 18.9264L4.584 22.824L6 14.5656L0 8.7168L8.292 7.512L12 0Z"
                          fill="#F59E0B"
                        ></path>
                      </svg>
                    </div>
                    <div class="w-auto p-1">
                      <svg
                        width="24"
                        height="23"
                        viewbox="0 0 24 23"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M12 0L15.708 7.512L24 8.7168L18 14.5656L19.416 22.824L12 18.9264L4.584 22.824L6 14.5656L0 8.7168L8.292 7.512L12 0Z"
                          fill="#F59E0B"
                        ></path>
                      </svg>
                    </div>
                    <div class="w-auto p-1">
                      <svg
                        width="24"
                        height="23"
                        viewbox="0 0 24 23"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M12 0L15.708 7.512L24 8.7168L18 14.5656L19.416 22.824L12 18.9264L4.584 22.824L6 14.5656L0 8.7168L8.292 7.512L12 0Z"
                          fill="#F59E0B"
                        ></path>
                      </svg>
                    </div>
                    <div class="w-auto p-1">
                      <svg
                        width="24"
                        height="23"
                        viewbox="0 0 24 23"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M12 0L15.708 7.512L24 8.7168L18 14.5656L19.416 22.824L12 18.9264L4.584 22.824L6 14.5656L0 8.7168L8.292 7.512L12 0Z"
                          fill="#F59E0B"
                        ></path>
                      </svg>
                    </div>
                  </div>
                  <h3 class="mb-4 text-xl font-semibold leading-snug">
                    <span>"AI-powered brilliance"</span>
                  </h3>
                  <p class="text-gray-600 font-medium">Wired</p>
                </div>

                <button
                  id="prevTestimonial" aria-label="Previous testimonial"
 
                  class="absolute left-0 top-1/2 transform -translate-y-1/2 opacity-30 transition-all duration-300 ease-in-out hover:opacity-100"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke-width="1.5"
                    stroke="currentColor"
                    class="w-6 h-6"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      d="M15.75 19.5L8.25 12l7.5-7.5"
                    />
                  </svg>
                </button>
                <button
                  id="nextTestimonial" aria-label="Next testimonial"
 
                  class="absolute right-0 top-1/2 transform -translate-y-1/2 opacity-30 transition-all duration-300 ease-in-out hover:opacity-100"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke-width="1.5"
                    stroke="currentColor"
                    class="w-6 h-6"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      d="M8.25 4.5l7.5 7.5-7.5 7.5"
                    />
                  </svg>
                </button>
              </div>
            </div>
          </div>

          <footer class="border-t lg:border-none py-6 lg:py-0">
            <div class="">
              <nav
                class="-mb-6 columns-2 sm:flex sm:space-x-12"
                aria-label="Footer"
              >
                <div class="pb-6">
                   <nuxt-link to="/home"
                    class="text-lg leading-6 text-gray-600 hover:text-gray-900"
                    >Home</nuxt-link
                  >
                </div>
                <div class="pb-6">
                  <a
                    href="#pricing"
                    class="text-lg leading-6 text-gray-600 hover:text-gray-900"
                    >Pricing</a
                  >
                </div>
                <div class="pb-6">
                  <a
                    href="#features"
                    class="text-lg leading-6 text-gray-600 hover:text-gray-900"
                    >Features</a
                  >
                </div>
                <div class="pb-6">
                  <a
                    href="#faq"
                    class="text-lg leading-6 text-gray-600 hover:text-gray-900"
                    >FAQ</a
                  >
                </div>
                <div class="pb-6">
                  <a
                    href="/terms"
                    class="text-lg leading-6 text-gray-600 hover:text-gray-900"
                    >Terms</a
                  >
                </div>
                <div class="pb-6">
                  <a
                    href="/privacy"
                    class="text-lg leading-6 text-gray-600 hover:text-gray-900"
                    >Privacy</a
                  >
                </div>
              </nav>

              <p class="mt-6 text-base leading-5 text-gray-500">
                &copy; 2024 Simple.Company, Inc. All rights reserved.
              </p>
            </div>
          </footer>

          <!--
				  <div class="pointer-events-none fixed bottom-0 sm:flex sm:pb-5">
					 <div class="pointer-events-auto flex items-center justify-between gap-x-6 bg-purple-600 hover:bg-purple-700 transition-all duration-300 ease-in-out px-6 py-2.5 sm:rounded-xl sm:py-3 sm:pl-4 sm:pr-3.5">
						<p class="text-sm leading-6 text-white">
						  <a href="#">
							 <strong class="font-semibold">GeneriCon 2023</strong><svg viewBox="0 0 2 2" class="mx-2 inline h-0.5 w-0.5 fill-current" aria-hidden="true"><circle cx="1" cy="1" r="1" /></svg>Join us in Denver from June 7 – 9 to see what’s coming next&nbsp;<span aria-hidden="true">&rarr;</span>
						  </a>
						</p>
						<button type="button" class="-m-1.5 flex-none p-1.5">
						  <span class="sr-only">Dismiss</span>
						  <svg class="h-5 w-5 text-white" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
							 <path d="M6.28 5.22a.75.75 0 00-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 101.06 1.06L10 11.06l3.72 3.72a.75.75 0 101.06-1.06L11.06 10l3.72-3.72a.75.75 0 00-1.06-1.06L10 8.94 6.28 5.22z" />
						  </svg>
						</button>
				  	 	</div>
					 </div> -->
        </section>
      </div>

      <!-- Right column -->
      <div class="w-full z-10 sticky top-0 hidden lg:block">
        <div
          class="bg-white text-gray-600 border-0 border-r border-l border-b shadow-2xl rounded-b-xl"
        >
          <div class="border-b">
            <div class="hidden sm:block">
              <nav
                v-if="showLogin"
                id="main-tabs"
                class="isolate flex divide-x divide-gray-200"
                aria-label="Tabs"
              >
                <p
                  @click="showLogin = false"
                  class="hover:bg-gray-100 hover:text-gray-900 group relative min-w-0 flex-1 overflow-hidden bg-gray-50 py-5 px-4 text-center text-xl font-semibold focus:z-10"
                  :class="!showLogin ? 'text-gray-900' : 'text-gray-500'"
                >
                  <span>Pricing</span>
                </p>
                <p
                  @click="showLogin = true"
                  class="hover:text-gray-900 group relative min-w-0 flex-1 overflow-hidden bg-white py-5 px-4 text-center text-xl font-semibold hover:bg-gray-50 focus:z-10"
                  :class="showLogin ? 'text-gray-900' : 'text-gray-500'"
                >
                  <span>Login</span>
                </p>
              </nav>
              <nav
                v-else
                class="isolate flex divide-x divide-gray-200"
                aria-label="Pricing Tabs"
              >
                <p
                  @click="showPersonal = true"
                  class="hover:bg-gray-100 group relative min-w-0 hover:text-gray-700 flex-1 overflow-hidden py-5 px-4 text-center text-xl font-semibold focus:z-10"
                  :class="
                    showPersonal
                      ? 'bg-gray-50 text-gray-900'
                      : 'bg-white text-gray-500'
                  "
                >
                  <span>Personal</span>
                </p>
                <p
                  @click="showPersonal = false"
                  :class="
                    !showPersonal
                      ? 'bg-gray-50 text-gray-900'
                      : 'bg-white text-gray-500'
                  "
                  class="hover:text-gray-700 group relative min-w-0 flex-1 overflow-hidden py-5 px-4 text-center text-xl font-semibold hover:bg-gray-50 focus:z-10"
                >
                  <span>Team</span>
                  <span
                    class="inline-flex items-center rounded-md bg-green-50 px-2 py-2 text-xs font-semibold text-green-700 ring-1 ring-inset ring-green-600/20 ml-2"
                    >DON'T MISS</span
                  >
                </p>
              </nav>
            </div>
          </div>

          <div v-if="!showLogin">
            <div v-if="showPersonal" class="px-6 py-4">
              <p class="mb-4 text-xl font-bold leading-7">Personal Plan</p>
              <p class="mb-4 text-lg leading-7">
                Empower your solo projects with AI-driven database design.
              </p>

              <ul
                role="list"
                class="my-8 space-y-3 text-lg font-medium leading-6 text-gray-600"
              >
                <li class="flex gap-x-3">
                  <svg
                    class="h-6 w-5 flex-none text-blue-600"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      fill-rule="evenodd"
                      d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z"
                      clip-rule="evenodd"
                    />
                  </svg>
                  Unlimited projects
                </li>
                <li class="flex gap-x-3">
                  <svg
                    class="h-6 w-5 flex-none text-blue-600"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      fill-rule="evenodd"
                      d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z"
                      clip-rule="evenodd"
                    />
                  </svg>
                  AI-powered assistance
                </li>
                <li class="flex gap-x-3">
                  <svg
                    class="h-6 w-5 flex-none text-blue-600"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      fill-rule="evenodd"
                      d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z"
                      clip-rule="evenodd"
                    />
                  </svg>
                  Export in multiple formats
                </li>
              </ul>

              <p class="mb-4 text-lg font-semibold leading-7">
                One-time payment, lifetime access
              </p>
              <p class="mb-8 text-lg leading-7">
                Invest once in your productivity, enjoy benefits forever.
              </p>
              <button
                @click="openLemonCheckout(pricings[0])"
                v-if="pricings"
                class="w-full bg-blue-500 text-white py-6 px-4 rounded-xl shadow hover:bg-blue-600 text-2xl font-bold transition-all duration-300 ease-in-out"
              >
                Get Lifetime Access - ${{ pricings[0].salePrice }}
              </button>
            </div>

            <div v-else class="px-6 py-4">
              <p class="mb-4 text-xl font-bold leading-7">Team Plan</p>
              <p class="mb-4 text-lg leading-7">
                Collaborate seamlessly on database designs with your team.
              </p>

              <ul
                role="list"
                class="my-8 space-y-3 text-lg font-medium leading-6 text-gray-600"
              >
                <li class="flex gap-x-3">
                  <svg
                    class="h-6 w-5 flex-none text-blue-600"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      fill-rule="evenodd"
                      d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z"
                      clip-rule="evenodd"
                    />
                  </svg>
                  Unlimited projects
                </li>
                <li class="flex gap-x-3">
                  <svg
                    class="h-6 w-5 flex-none text-blue-600"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      fill-rule="evenodd"
                      d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z"
                      clip-rule="evenodd"
                    />
                  </svg>
                  5 team member seats
                </li>
                <li class="flex gap-x-3">
                  <svg
                    class="h-6 w-5 flex-none text-blue-600"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      fill-rule="evenodd"
                      d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z"
                      clip-rule="evenodd"
                    />
                  </svg>
                  Real-time collaboration
                </li>
              </ul>

              <p class="mb-4 text-lg font-semibold leading-7">
                One-time payment, scalable solution
              </p>
              <p class="mb-8 text-lg leading-7">
                Need more seats? Contact us for custom team sizes.
              </p>
              <button
                @click="openLemonCheckout(pricings[1])"
                v-if="pricings"
                class="w-full bg-blue-500 text-white py-6 px-4 rounded-xl shadow hover:bg-blue-600 text-2xl font-bold transition-all duration-300 ease-in-out"
              >
                Get Team Access - ${{ pricings[1].salePrice }}
              </button>
            </div>
          </div>

          <div v-else class="mt-4 p-3">
            <div class="px-6 py-4">
              <h4 class="font-bold text-2xl mb-6">Login to Your Account</h4>
            <form id="login-form" @submit.prevent="">
                <div class="mb-4">
                  <p
                    v-if="showError"
                    class="text-red-500 font-semibold text-sm"
                  >
                    {{ errorMessage }}
                  </p>
                  <label
                    for="email"
                    class="block text-sm font-medium text-gray-700"
                    >Email</label
                  >
                  <input
                    type="email"
                    v-model="email"
                    :disabled="emailDis"
                    name="email"
                    id="email"
                    @click="showError = false"
                    class="block w-full rounded-md border-0 py-4 px-4 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 text-xl mt-1 leading-relaxed"
                  />
                </div>
                <div v-if="isSignUp" class="mb-4">
                  <label
                    for="first_name"
                    class="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
                    >First Name</label
                  >
                  <input
                    type="text"
                    v-model="first_name"
                    name="first_name"
                    id="first_name"
                    class="bg-gray-50 border border-gray-300 text-gray-900 sm:text-lg rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                    placeholder="first name"
                    required=""
                  />
                  <label
                    for="last_name"
                    class="block mb-2 text-sm font-medium text-gray-900 mt-1 dark:text-white"
                    >Last Name</label
                  >
                  <input
                    type="text"
                    v-model="last_name"
                    name="last_name"
                    id="last_name"
                    class="bg-gray-50 border border-gray-300 text-gray-900 sm:text-lg rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                    placeholder="last name"
                    required=""
                  />
                  <div
                    v-if="!showOTP"
                    class="relative flex justify-center text-xs uppercase"
                  >
                    <span class="bg-background px-2 py-3 text-muted-foreground">
                      Or continue with
                    </span>
                  </div>
                </div>

                <div v-if="needPass">
                  <input
                    @click="showError = false"
                    type="password"
                    v-model="password"
                    name="password"
                    id="password"
                    placeholder="••••••••"
                    class="bg-gray-50 border border-gray-300 text-gray-900 sm:text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                    :class="showError ? 'border-red-500' : ''"
                    required=""
                  />
                </div>
              
                <div class="flex justify-center items-center space-x-2" v-if="showOTP && !showError">
                  <input
                    v-for="(digit, index) in 6"
                    :key="index"
                    class="otp-input w-12 h-12 border-2 border-gray-300 text-center text-lg rounded-md focus:outline-none focus:border-blue-500"
                    v-model="otpDigits[index]"
                    @input="handleInput(index)"
                    @keydown="handleBackspace($event, index)"
                    maxlength="1"
                    :autofocus="index === 0"
                    type="text"
                  />
                </div>
                <button
                  type="button"
                  id="get-otp"
                  class="w-full flex justify-center items-center bg-blue-500 text-white py-3 px-4 rounded-md shadow hover:bg-blue-600 text-lg font-semibold transition-all duration-300 ease-in-out"
                  v-if="!emailDis"
                  @click="checkEmail"
                >
                  <Loader2 v-if="loggedIn2" class="mr-2 h-4 w-4 animate-spin" />
                  Get OTP
                </button>
                <div id="otp-form" class="mt-6" v-if="!isSignUp && emailDis">
                  <button
                    type="button"
                    id="verify-otp"
                    class="w-full bg-green-500 flex justify-center items-center text-white py-3 px-4 rounded-md shadow hover:bg-green-600 text-lg font-semibold transition-all duration-300 ease-in-out"
                    :disabled="loggedIn"
                    @click="login()"
                  >
                    <Loader2
                      v-if="loggedIn"
                      class="mr-2 h-4 w-4 animate-spin"
                    />
                    Verify OTP
                  </button>
                </div>
                <button
                  :disabled="loggedIn"
                  class="w-full flex justify-center items-center bg-blue-500 text-white py-3 px-4 rounded-md shadow hover:bg-blue-600 text-lg font-semibold transition-all duration-300 ease-in-out"
                  v-else-if="isSignUp"
                  type="button"
                  @click="signUp()"
                >
                  <Loader2 v-if="loggedIn" class="mr-2 h-4 w-4 animate-spin" />
                  Sign Up with Email
                </button>
                <button
                  type="button"
                  id="google-signin"
                  class="w-full mt-4 bg-white text-gray-700 py-3 px-4 border border-gray-300 rounded-md shadow hover:bg-gray-50 text-lg font-semibold transition-all duration-300 ease-in-out flex items-center justify-center"
                  v-if="!showOTP"
                  variant="outline"
                  @click="signInWithOAuth(), (loggedInO = true)"
                  :disabled="loggedInO"
                >
                  <Loader2
                    v-if="loggedInO"
                    class="mr-2 h-4 w-4 text-gray-600 animate-spin"
                  />
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    class="mr-2 h-4 w-4"
                    fill="rgba(64,126,240,1)"
                  >
                    <path
                      d="M3.06364 7.50914C4.70909 4.24092 8.09084 2 12 2C14.6954 2 16.959 2.99095 18.6909 4.60455L15.8227 7.47274C14.7864 6.48185 13.4681 5.97727 12 5.97727C9.39542 5.97727 7.19084 7.73637 6.40455 10.1C6.2045 10.7 6.09086 11.3409 6.09086 12C6.09086 12.6591 6.2045 13.3 6.40455 13.9C7.19084 16.2636 9.39542 18.0227 12 18.0227C13.3454 18.0227 14.4909 17.6682 15.3864 17.0682C16.4454 16.3591 17.15 15.3 17.3818 14.05H12V10.1818H21.4181C21.5364 10.8363 21.6 11.5182 21.6 12.2273C21.6 15.2727 20.5091 17.8363 18.6181 19.5773C16.9636 21.1046 14.7 22 12 22C8.09084 22 4.70909 19.7591 3.06364 16.4909C2.38638 15.1409 2 13.6136 2 12C2 10.3864 2.38638 8.85911 3.06364 7.50914Z"
                    ></path>
                  </svg>
                  Sign in with Google
                </button>
              </form>

              <button
                @click="showLogin = false"
                class="w-full mt-4 bg-gray-200 text-gray-700 py-3 px-4 rounded-md shadow hover:bg-gray-300 text-lg font-semibold transition-all duration-300 ease-in-out"
              >
                Show Pricing
              </button>
            </div>
          </div>
        </div>

        <div id="login-content" class="mt-4 p-3" style="display: none">
          <div class="px-6 py-4">
            <h4 class="font-bold text-2xl mb-6">Login to Your Account</h4>
            <form id="login-form">
              <div class="mb-4">
                <p v-if="showError" class="text-red-500 font-semibold text-sm">
                  {{ errorMessage }}
                </p>
                <label
                  for="email"
                  class="block text-sm font-medium text-gray-700"
                  >Email</label
                >
                <input
                  type="email"
                  id="email"
                  name="email"
                  class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-300 focus:ring focus:ring-blue-200 focus:ring-opacity-50"
                />
              </div>
              <button
                type="button"
                id="get-otp"
                class="w-full bg-blue-500 text-white py-3 px-4 rounded-md shadow hover:bg-blue-600 text-lg font-semibold transition-all duration-300 ease-in-out"
              >
                Get OTP
              </button>
              <div class="mt-4 text-center"></div>
              <button
                v-if="!showOTP"
                variant="outline"
                type="button"
                class="w-full flex items-center justify-center"
                @click="signInWithOAuth()"
                :disabled="loggedInO"
              >
                <Loader2 v-if="loggedInO" class="mr-2 h-4 w-4 animate-spin" />
                Sign in with Google
              </button>
            </form>
            <div id="otp-form" class="mt-6" style="display: none">
              <button
                type="button"
                class="w-full bg-green-500 text-white py-3 px-4 rounded-md shadow hover:bg-green-600 text-lg font-semibold transition-all duration-300 ease-in-out"
                :disabled="loggedIn"
                v-if="!isSignUp && emailDis"
                @click="login()"
              >
                <Loader2 v-if="loggedIn" class="mr-2 h-4 w-4 animate-spin" />
                Verify OTP
              </button>
            </div>
          </div>
        </div>

        <div class="mt-6 flex justify-center items-center space-x-8">
          <img
            src="~/assets/img/visa.svg"
            alt="Visa"  loading="lazy"
            class="h-8 opacity-50 hover:opacity-100 cursor-pointer transition-all duration-300 ease-in-out"
          />
          <img
            src="~/assets/img/mastercard.svg"
            alt="Mastercard"  loading="lazy"
            class="h-8 opacity-50 hover:opacity-100 cursor-pointer transition-all duration-300 ease-in-out"
          />
          <img
            src="~/assets/img/paypal.svg"
            alt="Paypal"  loading="lazy"
            class="h-8 opacity-50 hover:opacity-100 cursor-pointer transition-all duration-300 ease-in-out"
          />
          <img
            src="~/assets/img/lemonsqueezy.svg"
            alt="LemonSqueezy"  loading="lazy"
            class="h-8 opacity-50 hover:opacity-100 cursor-pointer transition-all duration-300 ease-in-out"
          />
        </div>

        <div class="mt-8 px-4 text-center">
          <p class="text-lg font-semibold mb-2 text-green-600">
            Buy with confidence.
          </p>
          <p class="text-base mb-2 text-gray-600">
            Enjoy a full refund within 7 days if not satisfied.
          </p>
          <p class="text-sm text-gray-600 leading-relaxed">
            Before getting started, please review our
            <nuxt-link to="/terms" class="text-blue-600 hover:text-blue-800 underline"
              >Terms of Service</nuxt-link
            >,
            <a
              href="/privacy"
              class="text-blue-600 hover:text-blue-800 underline"
              >Privacy Policy</a
            >, and
            <a href="#faq" class="text-blue-600 hover:text-blue-800 underline"
              >FAQs</a
            >.
          </p>
        </div>

        <div class="p-6">
          <div id="testimonial-carousel" class="w-full p-8 relative">
            <div class="testimonial-slide md:max-w-xs mx-auto text-center">
              <div class="flex justify-center mb-6 -m-1">
                <div class="w-auto p-1">
                  <svg
                    width="24"
                    height="23"
                    viewbox="0 0 24 23"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M12 0L15.708 7.512L24 8.7168L18 14.5656L19.416 22.824L12 18.9264L4.584 22.824L6 14.5656L0 8.7168L8.292 7.512L12 0Z"
                      fill="#F59E0B"
                    ></path>
                  </svg>
                </div>
                <div class="w-auto p-1">
                  <svg
                    width="24"
                    height="23"
                    viewbox="0 0 24 23"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M12 0L15.708 7.512L24 8.7168L18 14.5656L19.416 22.824L12 18.9264L4.584 22.824L6 14.5656L0 8.7168L8.292 7.512L12 0Z"
                      fill="#F59E0B"
                    ></path>
                  </svg>
                </div>
                <div class="w-auto p-1">
                  <svg
                    width="24"
                    height="23"
                    viewbox="0 0 24 23"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M12 0L15.708 7.512L24 8.7168L18 14.5656L19.416 22.824L12 18.9264L4.584 22.824L6 14.5656L0 8.7168L8.292 7.512L12 0Z"
                      fill="#F59E0B"
                    ></path>
                  </svg>
                </div>
                <div class="w-auto p-1">
                  <svg
                    width="24"
                    height="23"
                    viewbox="0 0 24 23"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M12 0L15.708 7.512L24 8.7168L18 14.5656L19.416 22.824L12 18.9264L4.584 22.824L6 14.5656L0 8.7168L8.292 7.512L12 0Z"
                      fill="#F59E0B"
                    ></path>
                  </svg>
                </div>
                <div class="w-auto p-1">
                  <svg
                    width="24"
                    height="23"
                    viewbox="0 0 24 23"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M12 0L15.708 7.512L24 8.7168L18 14.5656L19.416 22.824L12 18.9264L4.584 22.824L6 14.5656L0 8.7168L8.292 7.512L12 0Z"
                      fill="#F59E0B"
                    ></path>
                  </svg>
                </div>
              </div>
              <h3 class="mb-4 text-xl font-semibold leading-snug">
                <span>"Exceptional Customer Service"</span>
              </h3>
              <p class="text-gray-600 font-medium">Forbes Magazine</p>
            </div>

            <div
              class="testimonial-slide md:max-w-xs mx-auto text-center"
              style="display: none"
            >
              <div class="flex justify-center mb-6 -m-1">
                <div class="w-auto p-1">
                  <svg
                    width="24"
                    height="23"
                    viewbox="0 0 24 23"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M12 0L15.708 7.512L24 8.7168L18 14.5656L19.416 22.824L12 18.9264L4.584 22.824L6 14.5656L0 8.7168L8.292 7.512L12 0Z"
                      fill="#F59E0B"
                    ></path>
                  </svg>
                </div>
                <div class="w-auto p-1">
                  <svg
                    width="24"
                    height="23"
                    viewbox="0 0 24 23"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M12 0L15.708 7.512L24 8.7168L18 14.5656L19.416 22.824L12 18.9264L4.584 22.824L6 14.5656L0 8.7168L8.292 7.512L12 0Z"
                      fill="#F59E0B"
                    ></path>
                  </svg>
                </div>
                <div class="w-auto p-1">
                  <svg
                    width="24"
                    height="23"
                    viewbox="0 0 24 23"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M12 0L15.708 7.512L24 8.7168L18 14.5656L19.416 22.824L12 18.9264L4.584 22.824L6 14.5656L0 8.7168L8.292 7.512L12 0Z"
                      fill="#F59E0B"
                    ></path>
                  </svg>
                </div>
                <div class="w-auto p-1">
                  <svg
                    width="24"
                    height="23"
                    viewbox="0 0 24 23"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M12 0L15.708 7.512L24 8.7168L18 14.5656L19.416 22.824L12 18.9264L4.584 22.824L6 14.5656L0 8.7168L8.292 7.512L12 0Z"
                      fill="#F59E0B"
                    ></path>
                  </svg>
                </div>
                <div class="w-auto p-1">
                  <svg
                    width="24"
                    height="23"
                    viewbox="0 0 24 23"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M12 0L15.708 7.512L24 8.7168L18 14.5656L19.416 22.824L12 18.9264L4.584 22.824L6 14.5656L0 8.7168L8.292 7.512L12 0Z"
                      fill="#F59E0B"
                    ></path>
                  </svg>
                </div>
              </div>
              <h3 class="mb-4 text-xl font-semibold leading-snug">
                <span>"Game-changing for our database design"</span>
              </h3>
              <p class="text-gray-600 font-medium">TechCrunch</p>
            </div>

            <div
              class="testimonial-slide md:max-w-xs mx-auto text-center"
              style="display: none"
            >
              <div class="flex justify-center mb-6 -m-1">
                <div class="w-auto p-1">
                  <svg
                    width="24"
                    height="23"
                    viewbox="0 0 24 23"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M12 0L15.708 7.512L24 8.7168L18 14.5656L19.416 22.824L12 18.9264L4.584 22.824L6 14.5656L0 8.7168L8.292 7.512L12 0Z"
                      fill="#F59E0B"
                    ></path>
                  </svg>
                </div>
                <div class="w-auto p-1">
                  <svg
                    width="24"
                    height="23"
                    viewbox="0 0 24 23"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M12 0L15.708 7.512L24 8.7168L18 14.5656L19.416 22.824L12 18.9264L4.584 22.824L6 14.5656L0 8.7168L8.292 7.512L12 0Z"
                      fill="#F59E0B"
                    ></path>
                  </svg>
                </div>
                <div class="w-auto p-1">
                  <svg
                    width="24"
                    height="23"
                    viewbox="0 0 24 23"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M12 0L15.708 7.512L24 8.7168L18 14.5656L19.416 22.824L12 18.9264L4.584 22.824L6 14.5656L0 8.7168L8.292 7.512L12 0Z"
                      fill="#F59E0B"
                    ></path>
                  </svg>
                </div>
                <div class="w-auto p-1">
                  <svg
                    width="24"
                    height="23"
                    viewbox="0 0 24 23"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M12 0L15.708 7.512L24 8.7168L18 14.5656L19.416 22.824L12 18.9264L4.584 22.824L6 14.5656L0 8.7168L8.292 7.512L12 0Z"
                      fill="#F59E0B"
                    ></path>
                  </svg>
                </div>
                <div class="w-auto p-1">
                  <svg
                    width="24"
                    height="23"
                    viewbox="0 0 24 23"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M12 0L15.708 7.512L24 8.7168L18 14.5656L19.416 22.824L12 18.9264L4.584 22.824L6 14.5656L0 8.7168L8.292 7.512L12 0Z"
                      fill="#F59E0B"
                    ></path>
                  </svg>
                </div>
              </div>
              <h3 class="mb-4 text-xl font-semibold leading-snug">
                <span>"AI-powered brilliance"</span>
              </h3>
              <p class="text-gray-600 font-medium">Wired</p>
            </div>

            <button
              id="prevTestimonial" aria-label="Previous testimonial"
              class="absolute left-0 top-1/2 transform -translate-y-1/2 opacity-30 transition-all duration-300 ease-in-out hover:opacity-100"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="1.5"
                stroke="currentColor"
                class="w-6 h-6"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M15.75 19.5L8.25 12l7.5-7.5"
                />
              </svg>
            </button>
            <button
              id="nextTestimonial" aria-label="Next testimonial"
              class="absolute right-0 top-1/2 transform -translate-y-1/2 opacity-30 transition-all duration-300 ease-in-out hover:opacity-100"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="1.5"
                stroke="currentColor"
                class="w-6 h-6"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M8.25 4.5l7.5 7.5-7.5 7.5"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
  </div>
</template>

<script setup>
const phone = ref('')
const name = ref('')

const showLogin = ref(false)
const showPersonal = ref(true)

import { CheckCircle2Icon, Loader2 } from 'lucide-vue-next'
const config = useRuntimeConfig()
const showError = ref(false)
const errorMessage = ref('')
const email = ref('')
const emailForgot = ref('')
// const phone = ref('')
const first_name = ref('')
const last_name = ref('')
const password = ref('password')
const isSignUp = ref(false)

const emailDis = ref(false)
const SignUp = ref(false)
const loggedIn = ref(false)
const loggedInO = ref(false)
const loggedIn2 = ref(false)
const isForgot = ref(false)
const isForgotSend = ref(false)
const needPass = ref(false)
const forgotText = ref('')
const client = useSupabaseClient()
const route = useRoute()
const account = useUserStore()
const otpDigits = ref([])
const showOTP = ref(false)
const pricings = ref()
const currentApp = ref('makemydb.com')

const loginForm = ref(null)


const value = ref([])
// const handleComplete = (e: string[]) => alert(e.join(''))


const scrollToLoginForm = (e) => {
  e.preventDefault()
  const form = loginForm.value.querySelector('.bg-white')
  if (form) {
    const headerOffset = 160 // Adjust this value as needed for mobile
    const elementPosition = form.getBoundingClientRect().top
    const offsetPosition = elementPosition + window.pageYOffset - headerOffset

    window.scrollTo({
      top: offsetPosition,
      behavior: 'smooth',
    })
  }
}

watch(currentApp, () => {
  if (currentApp.value == 'sitemap.so') {
    navigateTo('https://sitemap.so', { external: true })
  } else if (currentApp.value == 'makemyjson.com') {
    navigateTo('https://makemyjson.com', { external: true })
  }
})

const handleInput = (index) => {
  if (index < 6 - 1) {
  
      const nextInput = document.querySelectorAll('.otp-input')[index + 1]
      const nextInput1 = document.querySelectorAll('.otp-input2')[index + 1]

      nextInput.focus()
      nextInput1.focus()
   
  }
}

// Handle backspace for user convenience
const handleBackspace = (event, index) => {
  if (event.key === 'Backspace' && index > 0 && !otpDigits.value[index]) {
    const previousInput = document.querySelectorAll('.otp-input')[index - 1]
    const previousInput1 = document.querySelectorAll('.otp-input2')[index - 1]
    previousInput.focus()
    previousInput1.focus()
  }
}
const fullOTP = computed(() => otpDigits.value.join(''))
const checkEmail = async () => {
  //  try {
  loggedIn2.value = true
  const check = await $fetch('/api/admin/checkEmail', {
    method: 'post',
    body: { email: email.value },
  })
  if (email.value == 'admin@mail.com') {
    needPass.value = true
    isSignUp.value = false
  } else if (check) {
    try {
      const { data, error } = await client.auth.signInWithOtp({
        email: email.value,
        options: {
          // set this to false if you do not want the user to be automatically signed up
          shouldCreateUser: false,
        },
      })
      console.log(error)
      if (error) {
        errorMessage.value = error.message
        showError.value = true
        loggedIn2.value = false
        return true
      } else {
        showError.value = false
        showOTP.value = true}
    } catch (error) {
      errorMessage.value = error.message
      showError.value = true
      loggedIn2.value = false
      return true
    }
  } else isSignUp.value = true

  emailDis.value = true
}
const signUp = async () => {
  loggedIn.value = true
  try {
    const data = await client.auth.signUp({
      email: email.value,
      password: password.value,
      options: {
        data: {
          first_name: first_name.value,
          last_name: last_name.value,
        },
      },
    })
    if (data.data.user) {
      SignUp.value = true
    } else {
      errorMessage.value = data
      showError.value = true
    }
  } catch (error) {
    errorMessage.value = error
    showError.value = true
    // console.log(error)
  }

  loggedIn.value = false
}
const login = async () => {
  loggedIn.value = true
  // await supabase.auth.verifyOtp({
  //   email,
  //   token: '123456',
  //   type: 'email',
  // })
  if (email.value == 'admin@mail.com') {
    const { data, error } = await client.auth.signInWithPassword({
      email: email.value,
      password: password.value,
    })
  } else {
    const { data, error } = await client.auth.verifyOtp({
      email: email.value,
      token: fullOTP.value,
      type: 'email',
    })
    if (error) {
      errorMessage.value = error.message
      showError.value = true
      console.log(error)
    }
    if (data.user) {
      navigateTo('/home')
      // if (route.fullPath != '/login') navigateTo(route.fullPath)
    }

    loggedIn.value = false
  }
}

const user = useSupabaseUser()
watchEffect(async () => {
  if (user.value) {
    navigateTo('/home')
  }
  })
const signInWithOAuth = async () => {
  try {
    loggedInO.value = true
    const { user, error } = await client.auth.signInWithOAuth({
      provider: 'google',
    })
  } catch (error) {
    loggedInO.value = false
  }
}

const getPricing = async () => {
  const { data } = await $fetch('/api/pricings')

  if (data) {
    pricings.value = data
  }
}
const openLemonCheckout = (plan) => {
  let checkoutUrl = plan.paymentUrl

  checkoutUrl =
    checkoutUrl +
    `?checkout[custom][app]=${config.public.appDomain}& checkout[custom][plan_name]=${plan.name}`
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
          // if (orderData) {
          //      try {
          //        const data = $fetch('/api/users/lemon_subscription', {
          //         method: 'post',
          //         body: {
          //         user_id: store.user.id,
          //           lemon_customer_id:String(orderData.data.attributes.customer_id),
          //           lemon_product_id:String(orderData.data.attributes.first_order_item.product_id),
          //           lemon_variant_id:String(orderData.data.attributes.first_order_item.variant_id),
          //           subscription_id: String(subscriptions.value.data[0].id),
          //           plan_name:plan.name

          //           }
          //        })
          //        if (data)
          //        {
          //                 const user = await $fetch(`/api/users/${store.user.supabase_uid}`)
          //             if (user) {
          //               store.setUser(user)
          //             }
          //       }
          //   }
          //   catch (error)
          //      {
          //       console.log(error)
          //     }
          // }
        }
      },
    })

    LemonSqueezy.Url.Open(checkoutUrl)
  }
}
onMounted(() => {
  getPricing()
})
definePageMeta({
  layout: 'custom',
  colorMode: 'light',
})
</script>

<style lang="scss" scoped>
// @import url('https://rsms.me/inter/inter.css');
// html {
//   font-family: 'Inter', sans-serif !important;
// }
// @supports (font-variation-settings: normal) {
//   html {
//     font-family: 'Inter var', sans-serif !important;
//   }
// }

* {
  font-feature-settings: 'ss01', 'cv11', 'cpsp', 'case', 'zero', 'ss02', 'ss03',
    'cv01', 'cv05', 'cv06', 'cv08', 'cv09', 'cv10', 'cv11';
}

body {
  background: #fafafa;
  /* background-image: radial-gradient(circle, #d1d5db 1px, transparent 1px); */
  /* background-image: 
			linear-gradient(to right, #f5f5f5 1px, transparent 1px),
			linear-gradient(to bottom, #f5f5f5 1px, transparent 1px);
		  background-size: 30px 30px; */
}

a {
  font-weight: bold;
}

.update-content {
  max-height: 0;
  overflow: hidden;
  transition: max-height 0.3s ease-out, opacity 0.3s ease-out,
    margin 0.3s ease-out;
  opacity: 0;
  margin-top: 0;
}

.update-content.open {
  max-height: 1000px; /* Adjust this value based on your content */
  opacity: 1;
  margin-top: 0.5rem;
}

.update-accordion svg {
  transition: transform 0.3s ease-out;
}

.update-accordion.open svg {
  transform: rotate(180deg);
}
</style>
