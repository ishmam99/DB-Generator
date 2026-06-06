<template>
 
  <ClientOnly >
    <div v-if="loading" class="loading-overlay flex gap-2">
      <div class="loading-spinner"></div>
      <h1>Wait a sec ...</h1>
    </div>
    <Toaster />

    <div class="mx-auto max-h-full">
      <Sheet v-model:open="showPricing">
        <SheetTrigger> </SheetTrigger>
        <SheetContent side="right" class="overflow-y-auto">
          <SheetHeader> </SheetHeader>

          <h1 class="pt-10 px-4 flex gap-1 text-yellow-600">
            <BadgeInfoIcon /> Please upgrade your plan to add more projects
          </h1>
          <PricingSlider />
        </SheetContent>
      </Sheet>
      <!-- <Sheet :open="!user && showPrompt">
        <SheetTrigger></SheetTrigger>
        <SheetContent :side="'right'" class="overflow-y-auto">
          <SheetHeader>
            <div class="p-6">
              <div>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="207"
                  height="23"
                  fill="none"
                >
                  <path
                    stroke="#2F80ED"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2.111"
                    d="m15.401 15.401 4.067 4.067M6.888 2.146l.745 2.776M4.922 7.633 2.145 6.89M13.369 3.88l-2.034 2.034m-5.421 5.42L3.882 13.37m4.743-4.744 4.792 11.5 1.7-5.008 5.008-1.7-11.5-4.792Z"
                  />
                  <path
                    fill="#020817"
                    d="M31.424 18.003c-.48 0-.504-.456-.312-.864.6-1.44.696-2.304.72-3.6L32 4.947c.048-2.136.072-2.136-.768-3.24-.264-.336-.192-.816.336-.816h3.912c.624 0 .672.096 1.176 1.248l3.672 8.256c.144.36.432.336.576 0l3.648-8.52c.312-.744.6-.984 1.008-.984h3.792c.528 0 .6.48.336.816-.84 1.104-.816 1.104-.768 3.24l.192 9c.048 2.136.072 2.136.912 3.24.264.336.192.816-.336.816h-4.944c-.528 0-.6-.48-.336-.816.84-1.104.816-1.104.768-3.24l-.192-7.992c0-.432-.336-.48-.504-.096l-3.864 9.144c-.312.744-.696 1.008-1.248 1.008-.528 0-.912-.264-1.248-1.008L34.064 5.86c-.168-.408-.528-.336-.528.12 0 1.992.024 4.008.144 6 .24 3.096.816 3.696 1.608 5.04.264.456.24.984-.288.984h-3.576ZM55.522 18.243c-2.04 0-3.936-1.224-3.936-3.576 0-3.12 3.816-4.656 7.344-5.544.24-.072.384-.24.36-.504-.096-1.776-.576-2.472-1.44-2.472-2.184 0-1.2 3.312-3.744 3.312-1.08 0-1.656-.744-1.656-1.632 0-2.04 2.616-3.216 5.448-3.216 3.552 0 5.232 1.512 5.232 4.752V15.1c0 1.2.36 1.392 1.056 1.32.552-.048.744.456.384.816-.456.48-1.512 1.008-2.568 1.008-1.104 0-2.016-.456-2.4-1.656-.072-.288-.192-.288-.408-.024-.936 1.2-2.304 1.68-3.672 1.68Zm-.072-4.2c0 1.152.672 1.896 1.656 1.896 1.296 0 2.184-1.416 2.184-2.76l.024-2.208c0-.312-.312-.432-.816-.264-2.088.744-3.048 1.944-3.048 3.336ZM65.918 18.003c-.529 0-.6-.48-.337-.816.84-1.104.84-1.104.84-3.24v-9c0-2.088 0-2.088-.576-3.048-.216-.384-.287-.888.264-1.032l2.928-.792c.72-.192 1.224-.048 1.224 1.152v9.384c0 .36.24.504.529.264.72-.576 1.44-1.272 1.991-1.848 1.344-1.44 1.465-2.616.984-3.336-.264-.384-.192-.888.457-.888h3.84c.48 0 .576.408.312.72-.384.48-1.248 1.32-2.52 2.688-.409.432-.817.84-1.225 1.248-.192.192-.216.384-.047.6 1.224 1.488 2.4 3.48 3.24 5.328.383.816.743 1.32 1.103 1.824.24.336.145.792-.335.792h-4.705c-.36 0-.456-.432-.264-.792.385-.696.385-.96-.072-1.992-.408-.96-1.032-2.016-1.632-2.76-.168-.216-.335-.264-.456-.168-1.007.84-1.2 1.176-1.2 2.064 0 1.728.049 1.8.84 2.832.264.336.192.816-.335.816h-4.849Z"
                  />
                  <path
                    fill="#020817"
                    d="M85.443 18.243c-3.888 0-6.504-2.688-6.504-6.6 0-3.432 2.136-6.984 6.816-6.984 2.76 0 4.584 1.488 4.584 3.648 0 2.256-2.208 3.648-6.408 4.32-.312.048-.432.24-.312.528.672 1.44 1.896 2.04 3.288 2.04 1.92 0 2.496-1.008 2.928-1.008.264 0 .456.144.456.528 0 .744-1.08 3.528-4.848 3.528Zm-2.352-7.92v.456c.024.288.216.432.504.36 2.448-.576 3.336-2.064 3.336-3.36 0-.936-.504-1.584-1.416-1.584-1.632 0-2.424 1.92-2.424 4.128ZM92.502 18.003c-.48 0-.504-.456-.312-.864.6-1.44.696-2.304.72-3.6l.168-8.592c.048-2.136.072-2.136-.768-3.24-.264-.336-.192-.816.336-.816h3.912c.624 0 .672.096 1.176 1.248l3.672 8.256c.144.36.432.336.576 0l3.648-8.52c.312-.744.6-.984 1.008-.984h3.792c.528 0 .6.48.336.816-.84 1.104-.816 1.104-.768 3.24l.192 9c.048 2.136.072 2.136.912 3.24.264.336.192.816-.336.816h-4.944c-.528 0-.6-.48-.336-.816.84-1.104.816-1.104.768-3.24l-.192-7.992c0-.432-.336-.48-.504-.096l-3.864 9.144c-.312.744-.696 1.008-1.248 1.008-.528 0-.912-.264-1.248-1.008L95.142 5.86c-.168-.408-.528-.336-.528.12 0 1.992.024 4.008.144 6 .24 3.096.816 3.696 1.608 5.04.264.456.24.984-.288.984h-3.576ZM115.928 22.995c-1.824 0-3.528-1.08-3.528-2.784 0-1.152.72-1.752 1.632-1.752 1.608 0 1.92 2.232 3.24 2.232 1.104 0 2.448-1.272 3.456-4.512-.624.672-1.392 1.152-2.376 1.152-2.688 0-4.44-1.8-4.968-5.88a82.161 82.161 0 0 0-.36-2.592c-.12-2.136-.168-2.136-1.008-3.24-.264-.336-.192-.816.336-.816h4.848c.528 0 .6.48.336.816-.84 1.104-.816 1.104-.72 3.24.12.744.168 1.44.24 2.064.288 2.832.624 4.56 2.208 4.56 1.464 0 2.352-2.472 2.28-6.864-.024-1.128-.096-2.16-.72-3-.264-.384-.192-.816.336-.816h3.312c.528 0 .624.408.36.792-.432.648-.744 1.608-.84 2.52-.408 2.856-.816 5.16-1.344 7.08-1.32 4.728-3.288 7.8-6.72 7.8ZM126.505 18.003c-.528 0-.6-.48-.336-.816.84-1.104.84-1.104.84-3.24v-9c0-2.136 0-2.136-.84-3.24-.264-.336-.192-.816.336-.816h6.144c8.496 0 9.672 4.896 9.672 8.448 0 5.016-2.568 8.664-8.88 8.664h-6.936Zm4.464-3.84c0 1.632.024 2.256 1.8 2.256 3.552 0 5.016-2.952 5.016-6.816 0-3.936-1.488-7.128-5.16-7.128-1.656 0-1.656.528-1.656 1.992v9.696ZM144.505 18.003c-.528 0-.6-.48-.336-.816.84-1.104.84-1.104.84-3.24v-9c0-2.136 0-2.136-.84-3.24-.264-.336-.192-.816.336-.816h7.176c3.864 0 6.24 1.464 6.24 3.672 0 1.464-.768 2.736-2.376 3.576-.288.144-.288.288.024.384 2.28.672 3.576 2.112 3.576 4.296 0 2.784-1.992 5.184-6.72 5.184h-7.92Zm4.464-3.168c0 1.44.504 1.632 2.04 1.632 2.184 0 3.648-.912 3.648-3.264 0-1.464-.864-2.952-2.088-3.672a.57.57 0 0 0-.552-.048c-.936.288-1.824.552-2.664.744-.264.048-.384.192-.384.456v4.152Zm0-6.648c0 .312.168.456.48.36l.552-.144c2.76-.768 3.72-2.04 3.72-3.576 0-1.416-.984-2.352-2.856-2.352-1.704 0-1.896.24-1.896 1.944v3.768Z"
                  />
                  <rect
                    width="39.494"
                    height="15.747"
                    x="167.145"
                    fill="#2F80ED"
                    rx="2.187"
                  />
                  <path
                    fill="#F8FAFC"
                    d="M172.047 11.873V3.146h3.494c.642 0 1.178.095 1.607.286.429.19.751.454.967.792.216.335.324.722.324 1.16 0 .34-.068.64-.205.898a1.757 1.757 0 0 1-.562.631 2.31 2.31 0 0 1-.81.345v.086a1.996 1.996 0 0 1 1.645 1.01c.182.31.273.679.273 1.107 0 .464-.115.877-.345 1.24-.228.361-.564.647-1.01.857-.446.21-.996.315-1.649.315h-3.729Zm1.845-1.508h1.504c.515 0 .89-.098 1.125-.294a.985.985 0 0 0 .354-.793c0-.241-.058-.454-.175-.639a1.182 1.182 0 0 0-.498-.435 1.71 1.71 0 0 0-.763-.157h-1.547v2.318Zm0-3.567h1.368c.253 0 .477-.044.673-.132.199-.09.355-.219.469-.384a.996.996 0 0 0 .175-.592.956.956 0 0 0-.337-.763c-.221-.193-.537-.29-.946-.29h-1.402v2.161Zm6.089 5.075V3.146h5.88v1.521h-4.035v2.08h3.733v1.521h-3.733v2.084h4.052v1.521h-5.897Zm7.015-7.206v-1.52h7.167v1.52h-2.671v7.206h-1.824V4.667h-2.672Zm8.786 7.206h-1.978l3.013-8.727h2.378l3.009 8.727h-1.978L198.04 5.14h-.068l-2.19 6.733Zm-.124-3.43h4.671v1.44h-4.671v-1.44Z"
                  />
                </svg>
              </div>
              <div class="max-w-2xl mt-8">
                <h2 class="text-base font-semibold leading-7 text-indigo-600">
                  The New Era of Database Design.
                </h2>
                <p
                  class="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl"
                >
                  AI-Powered One-Click Database Schema Generator
                </p>
                <p class="mt-6 text-lg leading-8 text-gray-600">
                  Our editor is your canvas, and your schema is the masterpiece.
                  Paint your database picture directly with our editor or let
                  the AI handle the brushstrokes.
                </p>
              </div>
            </div>
            <div class="mt-16 !mb-8 px-5 sm:mt-20 md:mt-24">
              <dl
                class="grid max-w-2xl grid-cols-1 gap-x-2 gap-y-8 text-base leading-7 text-gray-600 sm:grid-cols-1 lg:mx-0 lg:max-w-none lg:gap-x-2 lg:gap-y-8"
              >
                <div class="relative pl-9">
                  <dt class="inline font-semibold text-gray-900">
                    <svg
                      class="absolute left-1 top-1 h-5 w-5 text-indigo-600"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path
                        fill-rule="evenodd"
                        d="M5.5 17a4.5 4.5 0 01-1.44-8.765 4.5 4.5 0 018.302-3.046 3.5 3.5 0 014.504 4.272A4 4 0 0115 17H5.5zm3.75-2.75a.75.75 0 001.5 0V9.66l1.95 2.1a.75.75 0 101.1-1.02l-3.25-3.5a.75.75 0 00-1.1 0l-3.25 3.5a.75.75 0 101.1 1.02l1.95-2.1v4.59z"
                        clip-rule="evenodd"
                      />
                    </svg>
                    AI-Powered Database Expert.
                  </dt>
                  <dd class="inline">
                    Just a click and our AI drafts up a shiny new table or even
                    an entire database. It’s like having a data wizard in your
                    pocket.
                  </dd>
                </div>
                <div class="relative pl-9">
                  <dt class="inline font-semibold text-gray-900">
                    <svg
                      class="absolute left-1 top-1 h-5 w-5 text-indigo-600"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path
                        fill-rule="evenodd"
                        d="M5.5 17a4.5 4.5 0 01-1.44-8.765 4.5 4.5 0 018.302-3.046 3.5 3.5 0 014.504 4.272A4 4 0 0115 17H5.5zm3.75-2.75a.75.75 0 001.5 0V9.66l1.95 2.1a.75.75 0 101.1-1.02l-3.25-3.5a.75.75 0 00-1.1 0l-3.25 3.5a.75.75 0 101.1 1.02l1.95-2.1v4.59z"
                        clip-rule="evenodd"
                      />
                    </svg>
                    User-Friendly Interface.
                  </dt>
                  <dd class="inline">
                    With our sleek GUI, you're always just a few clicks away
                    from adding columns, defining relationships, or tweaking
                    your tables. And it’s all done with the ease of a seasoned
                    pro, even if you’re just starting out.
                  </dd>
                </div>
                <div class="relative pl-9">
                  <dt class="inline font-semibold text-gray-900">
                    <svg
                      class="absolute left-1 top-1 h-5 w-5 text-indigo-600"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path
                        fill-rule="evenodd"
                        d="M10 1a4.5 4.5 0 00-4.5 4.5V9H5a2 2 0 00-2 2v6a2 2 0 002 2h10a2 2 0 002-2v-6a2 2 0 00-2-2h-.5V5.5A4.5 4.5 0 0010 1zm3 8V5.5a3 3 0 10-6 0V9h6z"
                        clip-rule="evenodd"
                      />
                    </svg>
                    Quick Start with Zero Hassles.
                  </dt>
                  <dd class="inline">
                    Name your first table and hit 'Add'. Seriously, it’s that
                    simple. No need for the command line blues or tangled code.
                  </dd>
                </div>
                <div class="relative pl-9">
                  <dt class="inline font-semibold text-gray-900">
                    <svg
                      class="absolute left-1 top-1 h-5 w-5 text-indigo-600"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path
                        fill-rule="evenodd"
                        d="M15.312 11.424a5.5 5.5 0 01-9.201 2.466l-.312-.311h2.433a.75.75 0 000-1.5H3.989a.75.75 0 00-.75.75v4.242a.75.75 0 001.5 0v-2.43l.31.31a7 7 0 0011.712-3.138.75.75 0 00-1.449-.39zm1.23-3.723a.75.75 0 00.219-.53V2.929a.75.75 0 00-1.5 0V5.36l-.31-.31A7 7 0 003.239 8.188a.75.75 0 101.448.389A5.5 5.5 0 0113.89 6.11l.311.31h-2.432a.75.75 0 000 1.5h4.243a.75.75 0 00.53-.219z"
                        clip-rule="evenodd"
                      />
                    </svg>
                    Customize As You Want.
                  </dt>
                  <dd class="inline">
                    Add columns, notes, and make your database visually yours.
                    Assign colors to your tables—because who said database
                    design can't be both organized and pretty?
                  </dd>
                </div>
                <div class="relative pl-9">
                  <dt class="inline font-semibold text-gray-900">
                    <svg
                      class="absolute left-1 top-1 h-5 w-5 text-indigo-600"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path
                        fill-rule="evenodd"
                        d="M10 2.5c-1.31 0-2.526.386-3.546 1.051a.75.75 0 01-.82-1.256A8 8 0 0118 9a22.47 22.47 0 01-1.228 7.351.75.75 0 11-1.417-.49A20.97 20.97 0 0016.5 9 6.5 6.5 0 0010 2.5zM4.333 4.416a.75.75 0 01.218 1.038A6.466 6.466 0 003.5 9a7.966 7.966 0 01-1.293 4.362.75.75 0 01-1.257-.819A6.466 6.466 0 002 9c0-1.61.476-3.11 1.295-4.365a.75.75 0 011.038-.219zM10 6.12a3 3 0 00-3.001 3.041 11.455 11.455 0 01-2.697 7.24.75.75 0 01-1.148-.965A9.957 9.957 0 005.5 9c0-.028.002-.055.004-.082a4.5 4.5 0 018.996.084V9.15l-.005.297a.75.75 0 11-1.5-.034c.003-.11.004-.219.005-.328a3 3 0 00-3-2.965zm0 2.13a.75.75 0 01.75.75c0 3.51-1.187 6.745-3.181 9.323a.75.75 0 11-1.186-.918A13.687 13.687 0 009.25 9a.75.75 0 01.75-.75zm3.529 3.698a.75.75 0 01.584.885 18.883 18.883 0 01-2.257 5.84.75.75 0 11-1.29-.764 17.386 17.386 0 002.078-5.377.75.75 0 01.885-.584z"
                        clip-rule="evenodd"
                      />
                    </svg>
                    Flexible & Powerful.
                  </dt>
                  <dd class="inline">
                    Add columns with a variety of data types to fit exactly what
                    your data requires. VARCHAR, INT, BOOLEAN - you name it, we
                    have it.
                  </dd>
                </div>
                <div class="relative pl-9">
                  <dt class="inline font-semibold text-gray-900">
                    <svg
                      class="absolute left-1 top-1 h-5 w-5 text-indigo-600"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path
                        fill-rule="evenodd"
                        d="M7.84 1.804A1 1 0 018.82 1h2.36a1 1 0 01.98.804l.331 1.652a6.993 6.993 0 011.929 1.115l1.598-.54a1 1 0 011.186.447l1.18 2.044a1 1 0 01-.205 1.251l-1.267 1.113a7.047 7.047 0 010 2.228l1.267 1.113a1 1 0 01.206 1.25l-1.18 2.045a1 1 0 01-1.187.447l-1.598-.54a6.993 6.993 0 01-1.929 1.115l-.33 1.652a1 1 0 01-.98.804H8.82a1 1 0 01-.98-.804l-.331-1.652a6.993 6.993 0 01-1.929-1.115l-1.598.54a1 1 0 01-1.186-.447l-1.18-2.044a1 1 0 01.205-1.251l1.267-1.114a7.05 7.05 0 010-2.227L1.821 7.773a1 1 0 01-.206-1.25l1.18-2.045a1 1 0 011.187-.447l1.598.54A6.993 6.993 0 017.51 3.456l.33-1.652zM10 13a3 3 0 100-6 3 3 0 000 6z"
                        clip-rule="evenodd"
                      />
                    </svg>
                    DBML, SQL, and More.
                  </dt>
                  <dd class="inline">
                    Whether you’re importing existing schemas or you've got your
                    structure locked down in code, we’re compatible. Bring your
                    DBML, SQL, whatever you’ve got – we’ll handle it.
                  </dd>
                </div>
                <div class="relative pl-9">
                  <dt class="inline font-semibold text-gray-900">
                    <svg
                      class="absolute left-1 top-1 h-5 w-5 text-indigo-600"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path
                        d="M4.632 3.533A2 2 0 016.577 2h6.846a2 2 0 011.945 1.533l1.976 8.234A3.489 3.489 0 0016 11.5H4c-.476 0-.93.095-1.344.267l1.976-8.234z"
                      />
                      <path
                        fill-rule="evenodd"
                        d="M4 13a2 2 0 100 4h12a2 2 0 100-4H4zm11.24 2a.75.75 0 01.75-.75H16a.75.75 0 01.75.75v.01a.75.75 0 01-.75.75h-.01a.75.75 0 01-.75-.75V15zm-2.25-.75a.75.75 0 00-.75.75v.01c0 .414.336.75.75.75H13a.75.75 0 00.75-.75V15a.75.75 0 00-.75-.75h-.01z"
                        clip-rule="evenodd"
                      />
                    </svg>
                    No Fuss Project Management.
                  </dt>
                  <dd class="inline">
                    Flexibility is key. Save your progress, export your schema,
                    and import whenever you need. Your database, your rules.
                  </dd>
                </div>
                <div class="relative pl-9">
                  <dt class="inline font-semibold text-gray-900">
                    <svg
                      class="absolute left-1 top-1 h-5 w-5 text-indigo-600"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path
                        d="M4.632 3.533A2 2 0 016.577 2h6.846a2 2 0 011.945 1.533l1.976 8.234A3.489 3.489 0 0016 11.5H4c-.476 0-.93.095-1.344.267l1.976-8.234z"
                      />
                      <path
                        fill-rule="evenodd"
                        d="M4 13a2 2 0 100 4h12a2 2 0 100-4H4zm11.24 2a.75.75 0 01.75-.75H16a.75.75 0 01.75.75v.01a.75.75 0 01-.75.75h-.01a.75.75 0 01-.75-.75V15zm-2.25-.75a.75.75 0 00-.75.75v.01c0 .414.336.75.75.75H13a.75.75 0 00.75-.75V15a.75.75 0 00-.75-.75h-.01z"
                        clip-rule="evenodd"
                      />
                    </svg>
                    Collaboration-Friendly.
                  </dt>
                  <dd class="inline">
                    Working with a team? We've got the multi-user experience
                    down. Share the load, share the glory.
                  </dd>
                </div>
              </dl>
            </div>
            <div class="mx-auto max-w-7xl px-6 lg:px-8 mt-12 pb-4">
              <div class="mx-auto max-w-2xl">
                <h2 class="text-base font-semibold leading-7 text-indigo-600">
                  And guess what?
                </h2>
                <p class="mt-2 text-lg leading-8 text-gray-600">
                  Just enter the name of your first table and let the journey
                  begin. Sign up for the full adventure, and unlock the treasure
                  trove of features waiting for you. Crafting databases has
                  never been this friendly—or this fun!
                </p>
              </div>
            
            </div>
          </SheetHeader>
        </SheetContent>
      </Sheet> -->
      <Sheet v-model:open="loginForm">
        <SheetTrigger> </SheetTrigger>
        <SheetContent side="right">
          <SheetHeader>
            <SheetDescription> </SheetDescription>
          </SheetHeader>

          <Login class="py-2" />
        </SheetContent>
      </Sheet>
      <div
        class="w-full py-4 lg:py-5 px-3 bg-white dark:bg-slate-700 shadow justify-between items-center inline-flex"
      >
        <section class="h-7 justify-start items-center gap-1 sm:gap-3 flex">
          <div class="relative inline-block text-left">
            <div class="flex justify-between items-center">
              <label id="listbox-label" class="sr-only"
                >Select MakeMy product</label
              >
              <div class="relative">
                <div class="inline-flex items-center">
                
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
                    <p class="text-xl font-bold">MakeMy</p>
                    <Select v-model="currentApp" class="overflow-y-scroll">
                      <SelectTrigger
                        class="p-1 w-full px-3 py-2 overflow-hidden inline-flex items-center rounded-md bg-gray-100 h-11 border-none text-xl font-bold text-gray-600 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-600 focus:ring-offset-2 focus:ring-offset-gray-50"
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
            </div>
          </div>
          <div
            v-if="user?.role == 'anon'"
            class="justify-between gap-2 items-center inline-flex"
          >
            <!-- <UserNav  /> -->

            <!-- <DividerVerticalIcon class="w-3 sm:w-6 h-6 hidden lg:flex relative grey-500" /> -->
            <MainNav
              v-if="
                (router.currentRoute.value.name == 'dashboard' ||
                  router.currentRoute.value.name == 'pricing' ||
                  router.currentRoute.value.name == 'about' ||
                  router.currentRoute.value.name == 'blog') &&
                user.role == 'anon'
              "
              class="mx-6"
            />

          </div>
          <div
            class="flex gap-2 items-center"
            v-if="router.currentRoute.value.name == 'home'"
          >
            <Input
              disabled
              v-if="!user"
              placeholder="Project name"
              v-model="store.project"
              class="w-[100px] sm:w-[130px] text-xs sm:text-sm"
            ></Input>
            <h1
              class="flex items-center gap-2 text-xs sm:text-sm font-medium"
              @click="showProjects = !showProjects"
              v-else
            >
              <LayoutGridIcon class="w-4 h-4" />
              {{ store.currentProject?.name }}
            </h1>
            <Button
              v-if="user && store.currentProject"
              type="button"
              class="py-1 px-3 items-center justify-center sm:flex hidden"
              @click="store.generateAI = true"
              ><span class="hidden lg:flex">Create with AI</span>
              <Loader2Icon v-if="store.generateAI" class="animate-spin" />
              <MagicWandIcon v-else />
            </Button>
          </div>
        </section>
        <!-- {{ store.elements }} -->
        <section
          class="grow shrink basis-0 h-9 justify-end items-center gap-1 lg:gap-3 flex"
        >
          <div
            class="flex items-center space-x-4"
            v-if="router.currentRoute.value.name == 'home'"
          >
            <div
              v-if="collaborators.length > 0"
              class="flex items-center -space-x-3"
            >
              <div
                v-for="user1 in collaborators"
                class="border rounded-full p-[1px] border-gray-100"
              >
                <Avatar class="h-9 w-9 hidden sm:flex" v-if="user1">
                  <AvatarImage
                    v-if="user1?.avatar_url"
                    :src="user1?.avatar_url"
                    alt="@shadcn"
                  />
                  <AvatarFallback>{{
                    user1?.first_name[0] + user1?.last_name[0]
                  }}</AvatarFallback>
                </Avatar>
              </div>
            </div>
            <nuxt-link class="hidden md:block" to="/pricing">
              <Button
                ><PlusCircleIcon class="w-4 h-4" />
                <span class="hidden lg:block">Upgrade</span>
              </Button>
            </nuxt-link>

            <Switch
              v-if="store.user"
              id="code-editor"
              @click="handleChange"
              class="h-5 w-11"
              :checked="store.codeEditor"
            />
            <Switch
              v-else
              v-model:checked="loginForm"
              @click="handleChange"
              class="h-5 w-11"
            />
            <Label
              for="code-editor"
              class="hidden xl-plus:block text-gray-500 dark:text-white text-sm"
              >Editor</Label
            >

            <AlertDialog v-if="store.codeEditor">
              <AlertDialogTrigger as-child>
                <Button
                  class="dark:text-white dark:bg-slate-900 dark:border-slate-900 dark:hover:bg-slate-800 px-3 h-6 sm:h-9 flex"
                  ><span class="lg:block hidden">Generate</span
                  ><CloudLightning class="w-4 h-4" />
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle
                    >Generate tables from Editor?</AlertDialogTitle
                  >
                  <AlertDialogDescription>
                    This action will generate table on GUI based on DBML code
                    from code editor . Please beaware that this will remove
                    tables not belonging to the code editors
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction @click="store.generate = true"
                    >Continue</AlertDialogAction
                  >
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>

            <!-- <Sheet v-model:open="showProjects"> -->
            <Sheet v-model:open="showProjects">
              <SheetTrigger
                v-if="user && store.user"
                class="sm:flex hidden items-center gap-2 bg-gray-100 dark:bg-gray-900 px-3 py-2 rounded-lg"
                ><span class="font-medium text-[12px]"> My Projects</span>
                <LayoutGridIcon class="w-4 h-4 text-gray-500"
              /></SheetTrigger>
              <SheetContent side="right" class="overflow-y-auto">
                <SheetHeader>
                  <SheetDescription> </SheetDescription>
                </SheetHeader>

                <Projects @showProjectsSlider="showProjects = !showProjects" />
              </SheetContent>
            </Sheet>
          </div>

          <div class="justify-between sm:justify-end items-center gap-2 flex">
            <Button
              @click="loginForm = !loginForm"
              v-if="!user"
              class="hidden sm:block w-full text-xs md:text-sm px-2 md:px-3"
              >Login</Button
            >

         

            <DropdownMenu v-if="user">
              <DropdownMenuTrigger as-child>
                <div class="flex items-center space-x-2">
                  <div class="relative pb-2">
                    <span
                      v-if="store.user?.current_plan?.status == 'Active'"
                      class="top-11 relative h-3 w-10 rounded-t-md bg-blue-500 items-center justify-center hidden sm:flex text-white text-xs rounded-b-lg"
                      >Pro</span
                    >
                    <AlignJustifyIcon class="h-8 w-8 flex sm:hidden" />
                    <Avatar
                      class="h-9 w-9 hidden sm:flex"
                      v-if="user"
                      :class="
                        store.user?.current_plan?.status != 'Active'
                          ? ' mt-2'
                          : 'mt-[1px]'
                      "
                    >
                      <AvatarImage
                        v-if="store.user?.avatar_url"
                        :src="store.user?.avatar_url"
                        alt="@shadcn"
                      />
                      <AvatarFallback>{{
                        store.user?.first_name[0] + store.user?.last_name[0]
                      }}</AvatarFallback>
                    </Avatar>
                  </div>
                </div>
              </DropdownMenuTrigger>
              <DropdownMenuContent class="w-60" align="end">
                <div class="flex justify-between">
                  <DropdownMenuLabel class="font-normal space-x-2">
                    <div class="flex items-center w-full justify-between">
                      <div>
                        <div class="flex items-center gap-1" v-if="user">
                          <div class="relative">
                            <span
                              v-if="
                                store.user?.current_plan?.status == 'Active'
                              "
                              class="top-10 relative h-3 w-10 rounded-t-md bg-blue-500 items-center justify-center sm:hidden flex text-white text-xs rounded-b-lg"
                              >Pro</span
                            >
                            <Avatar class="h-10 w-10 flex sm:hidden">
                              <AvatarImage
                                :src="
                                  store.user?.avatar_url
                                    ? store.user.avatar_url
                                    : null
                                "
                                alt="@shadcn"
                              />
                              <AvatarFallback>{{
                                store.user?.first_name[0] +
                                store.user?.last_name[0]
                              }}</AvatarFallback>
                            </Avatar>
                          </div>
                          <div>
                            <p class="text-sm font-medium leading-none">
                              {{ store.user?.first_name }}
                            </p>
                            <p
                              class="text-xs leading-none text-muted-foreground"
                            >
                              {{ store.user?.email }}
                            </p>
                          </div>
                        </div>
                        <Button
                          class="w-full block sm:hidden"
                          @click="loginForm = !loginForm"
                          v-else
                          >Log In</Button
                        >
                      </div>
                      <!-- Dark mode switcher -->
                    </div>
                  </DropdownMenuLabel>
               
                </div>

               
                <DropdownMenuSeparator />

                <DropdownMenuGroup>
                  <Sheet v-if="user">
                    <SheetTrigger
                      class="flex justify-between px-2 dark:text-white text-gray-900 border-none shadow-none w-full bg-transparent text-sm"
                      >Profile
                      <DropdownMenuShortcut>⌘P</DropdownMenuShortcut>
                    </SheetTrigger>
                    <SheetContent side="right">
                      <SheetHeader>
                        <SheetDescription> </SheetDescription>
                      </SheetHeader>

                      <Profile />
                    </SheetContent>
                  </Sheet>
                  <DropdownMenuSeparator v-if="user?.role == 'anon'" />
                  <nuxt-link v-if="user?.role == 'anon'" to="/dashboard">
                    <DropdownMenuItem>
                      Dashboard
                      <DropdownMenuShortcut>⌘B</DropdownMenuShortcut>
                    </DropdownMenuItem></nuxt-link
                  >
                  <DropdownMenuSeparator class="md:hidden flex" />
                  <nuxt-link to="/pricing">
                    <DropdownMenuItem class="md:hidden flex">
                      <nuxt-link to="/pricing">
                        <span class="text-sm"> Upgrade </span>
                      </nuxt-link>
                      <DropdownMenuShortcut>⌘P</DropdownMenuShortcut>
                    </DropdownMenuItem>
                  </nuxt-link>

                  <DropdownMenuSeparator
                    v-if="user && customerPortal"
                    :to="customerPortal"
                  />
                  <nuxt-link v-if="user && customerPortal" :to="customerPortal">
                    <DropdownMenuItem>
                      Billing
                      <DropdownMenuShortcut>⌘B</DropdownMenuShortcut>
                    </DropdownMenuItem>
                  </nuxt-link>

                  <DropdownMenuSeparator class="flex sm:hidden" />
                  <Sheet v-model:open="showProjects">
                    <SheetTrigger
                      v-if="store.user"
                      class="flex sm:hidden justify-between py-1 px-2 dark:text-white text-gray-900 border-none shadow-none w-full bg-transparent text-sm"
                    >
                      My Projects<LayoutGridIcon class="w-4 h-4 text-gray-500"
                    /></SheetTrigger>
                    <SheetContent side="right">
                      <SheetHeader>
                        <SheetDescription> </SheetDescription>
                      </SheetHeader>

                      <Projects
                        @showProjectsSlider="showProjects = !showProjects"
                      />
                    </SheetContent>
                  </Sheet>
                  <DropdownMenuSeparator />
                  <Sheet v-if="user">
                    <SheetTrigger
                      class="flex justify-between px-2 py-1 text-sm dark:text-white text-gray-900 border-none shadow-none w-full bg-transparent"
                      >Teams
                      <DropdownMenuShortcut>⌘T</DropdownMenuShortcut>
                    </SheetTrigger>
                    <SheetContent side="right" class="overflow-y-auto">
                      <SheetHeader>
                        <SheetDescription> </SheetDescription>
                      </SheetHeader>

                      <Teams
                        v-if="
                          store.user.current_plan?.status == 'Active' ||
                          store.user?.teams.length > 0
                        "
                      />
                      <PricingSlider v-else />
                    </SheetContent>
                  </Sheet>

                  <!-- <DropdownMenuItem>New Team</DropdownMenuItem> -->
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuItem v-if="user">
                  <Button @click="logout"> Log out</Button>
                  <DropdownMenuShortcut>⇧⌘Q</DropdownMenuShortcut>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </section>
      </div>
      <slot />
    </div>
  </ClientOnly>
</template>
<script setup lang="ts">
import { useToast } from '@/components/ui/toast/use-toast'
import { importer } from '@dbml/core'
import { MagicWandIcon } from '@radix-icons/vue'
import {
  AlignJustifyIcon,
  BadgeInfoIcon,
  CloudLightning,
  LayoutGridIcon,
  Loader2,
  Loader2Icon,
  Moon,
  PlusCircleIcon,
  Sun,
} from 'lucide-vue-next'
const { toast } = useToast()

const fontSize = computed(() => {
  if (window.innerWidth < 768) return 10
})

const mySql = ref('')
const config = useRuntimeConfig()
const router = useRouter()
const route = useRoute()
const showShare = ref(false)
const showProjects = ref(false)
const settings = ref()
const saving = ref(false)
const user = useSupabaseUser()
const supabase = useSupabaseClient()
const store = useUserStore()

const url = ref('hello world')
const showPrompt = ref(true)
const loginForm = ref(false)
const importSqlDataButton = ref(false)
const exportSqlDataButton = ref(false)

const currentApp = ref('makemydb.com')

watch(currentApp, () => {
  if (currentApp.value == 'sitemap.so') {
    navigateTo('https://sitemap.so', { external: true })
  } else if (currentApp.value == 'makemyjson.com') {
    navigateTo('https://makemyjson.com', { external: true })
  }
})

const cacheProject = ref({
  name: '',
  details: '',
})
const handleChange = () => {
  if (!user.value) {
    store.codeEditor = false
    loginForm.value = true
  } else {
    store.codeEditor = !store.codeEditor
  }
}
// watch(loginForm, () => {
const editable = computed(() => {
  let sst = null
  if (store.user) {
    sst = store.user?.teams.find((e) => e.id == store.currentProject?.teamId)
  }
  if (!store.user) return false
  else if (store.currentProject?.userId == store.user?.id) return false
  else if (sst) return false
  else return true
})
//   store.showLogin = loginForm.value
// })
const currentplan = computed(() => {
  if (store.user?.current_plan?.status == 'Active')
    return store.pricings.find(
      (e) => e.name == store.user.current_plan?.plan_name
    )
  else return store.pricings.find((e) => e.name == 'Free')
})

const showPricing = ref(false)
watch(
  store,
  () => {
    if (store.showLogin == true) {
      loginForm.value = true
      store.showLogin = false
    }
  },
  {
    deep: true,
  }
)
const generate = () => {
  if (store.sql.length > 0) {
    importSqlData.value = false
    store.importSqlData = true
  } else {
    toast({
      title: 'No Sql Found.',
      description: 'Please write any sql or upload a sql file first.',
      variant: 'warning',
    })
  }
}
const sending = ref(false)
const invitationEmail = ref()
const copied = ref(false)

const importType = ref('')
const errors = ref('')
const codeEditor = ref(false)
const saveCacheProject = ref(false)
const readSql = (event) => {
  errors.value = null
  const selectedFile = event.target.files[0]

  if (selectedFile) {
    const reader = new FileReader()

    reader.onload = () => {
      // Read the content of the file and store it in the fileContent variable
      try {
        store.sql = importer.import(reader.result, importType.value)
      } catch (error) {
        store.sql = reader.result
        errors.value = error
      }

      // importer.import(reader.result, importType.value)
    }

    reader.readAsText(selectedFile)
  }
}
const saveTable = async () => {
  if (!user.value) {
    loginForm.value = true
  } else {
    if (store.currentProject) {
      let project = store.currentProject
      saving.value = true
      try {
        let dataTable = []
        let pos = []
        store.elements.map((el) => {
          if (el.projectId == store.currentProject?.id) {
            pos.push(el.position)
            let d = JSON.stringify(el)
            dataTable.push(JSON.stringify(el))
          }
        })

        const data = await $fetch(`/api/project/${store.currentProject?.id}`, {
          method: 'post',
          body: dataTable,
        })

        saving.value = false
        toast({
          title: 'Project Saved Successfully',
          variant: 'success',
        })
        store.saveAvailable = false
        setTimeout(() => {
          store.elements = []
          store.setProject(data)
          store.currentProject = data
          let ind = store.user.projects.findIndex((e) => e.id == data.id)
          if (ind) {
            store.user.projects[ind] = data
          }
        }, 1000)
      } catch (error) {
        saving.value = false
        toast({
          title: 'Uh oh! Something went wrong.',
          description: 'There was a problem with your request.',
          variant: 'destructive',
        })
      }
    } else {
      toast({
        title: 'Please select a project to save.',
        description: 'Can not save without any project is selected.',
        variant: 'warning',
      })
    }
  }
}
const publicLoading = ref(false)
const makePublic = async () => {
  publicLoading.value = true
  setTimeout(async () => {
    let projectData = {
      id: store.currentProject.id,
      is_public: true,
    }
    const data = await $fetch(`/api/project/update`, {
      method: 'post',
      body: projectData,
    })
    toast({
      title: 'Project shared as public schema.',
      // description: 'Can not save without any project is selected.',
      variant: 'success',
    })
    publicLoading.value = false
    store.currentProject.is_public = true
  }, 1500)
}
const accordionItems = [
  {
    value: 'item-1',
    title: 'Is it accessible?',
    content: 'Yes. It adheres to the WAI-ARIA design pattern.',
  },
  {
    value: 'item-2',
    title: 'Is it unstyled?',
    content:
      "Yes. It's unstyled by default, giving you freedom over the look and feel.",
  },
  {
    value: 'item-3',
    title: 'Can it be animated?',
    content: 'Yes! You can use the transition prop to configure the animation.',
  },
]
const importData = (type) => {
  if (!user.value) {
    loginForm.value = true
  } else {
    errors.value = null
    importType.value = type
    importSqlData.value = true
    importSqlDataButton.value = false
  }
}
const exportSql = () => {
  exportSqlDataButton.value = false
  if (!user.value) {
    loginForm.value = true
  } else {
    if (store.user.current_plan?.status != 'Active') {
      toast({
        title: 'Only Subscribed users can use this feature.',
       
        variant: 'warning',
      })
      return true
    }
    if (store.currentProject) {
      store.exportSqlData = true
    } else {
      toast({
        title: 'Please select a project to export.',
        description: 'Can not export without any project is selected.',
        variant: 'warning',
      })
    }
  }
}
const exportPdf = () => {
  exportSqlDataButton.value = false
  if (!user.value) {
    loginForm.value = true
  } else {
    if (store.user.current_plan?.status != 'Active') {
      toast({
        title: 'Only Subscribed users can use this feature.',
        // description: 'To export sql from dbml user must have a subscription plan.',
        variant: 'warning',
      })
      return true
    }
    if (store.currentProject) {
      store.exportPdfData = true
    } else {
      toast({
        title: 'Please select a project to export.',
        description: 'Can not export without any project is selected.',
        variant: 'warning',
      })
    }
  }
}
const exportText = () => {
  exportSqlDataButton.value = false
  if (!user.value) {
    loginForm.value = true
  } else {
    if (store.user.current_plan?.status != 'Active') {
      toast({
        title: 'Only Subscribed users can use this feature.',
        // description: 'To export sql from dbml user must have a subscription plan.',
        variant: 'warning',
      })
      return true
    }
    if (store.currentProject) {
      store.exportTextData = true
    } else {
      toast({
        title: 'Please select a project to export.',
        description: 'Can not export without any project is selected.',
        variant: 'warning',
      })
    }
  }
}
const exportJson = () => {
  exportSqlDataButton.value = false
  if (!user.value) {
    loginForm.value = true
  } else {
    if (store.user.current_plan?.status != 'Active') {
      toast({
        title: 'Only Subscribed users can use this feature.',
        // description: 'To export sql from dbml user must have a subscription plan.',
        variant: 'warning',
      })
      return true
    }
    if (store.currentProject) {
      store.exportJsonData = true
    } else {
      toast({
        title: 'Please select a project to export.',
        description: 'Can not export without any project is selected.',
        variant: 'warning',
      })
    }
  }
}
const importSqlData = ref(false)
const share = () => {
  if (!user.value) {
    loginForm.value = true
  } else {
    if (store.currentProject) {
      copied.value = false
      url.value =
        config.public.appDomain + '?project=' + store.currentProject.slug
      showShare.value = true
    } else {
      toast({
        title: 'Please select a project to share.',
        description: 'Can not share without any project is selected.',
        variant: 'warning',
      })
    }
  }
}
const colorMode = useColorMode()
const changeColor = () =>
  (colorMode.preference = colorMode.value === 'light' ? 'dark' : 'light')
const logout = async () => {
  const { error } = await supabase.auth.signOut()

  let st = store.settings
  store.$reset()
  store.settings = st
  useRouter().push('/')
}
async function getAccount() {
  try {
    return await $fetch(`/api/users/${user.value?.id ?? ''}`)
  } catch (error) {
    console.error('Error fetching user data:', error)
    return null
  }
}

const saveFromCache = async () => {
  if (currentplan.value.projectsAllowed <= store.user.projects.length) {
    showPricing.value = true
    saveCacheProject.value = false
    return true
  }
  publicLoading.value = true
  try {
    cacheProject.value.userId = store.user.id

    const data = await $fetch('/api/project/create', {
      method: 'post',
      body: cacheProject.value,
    })
    let dataTable = []

    if (data) {
      store.cachedTable.map((el) => {
        el.projectId = data.id
        dataTable.push(JSON.stringify(el))
      })
    }
    const projectData = await $fetch(`/api/project/${data.id}`, {
      method: 'post',
      body: dataTable,
    })
    if (projectData) {
      store.user.projects.push(projectData)
      store.currentProject = projectData
      store.elements = []
      let tables = projectData.tables.map((p) => {
        store.elements.push(JSON.parse(p))
      })
    }
    store.cachedTable = []

    toast({
      title: 'Project Created Successfully',
    })
  } catch (error) {
    toast({
      title: 'Uh oh! Something went wrong.',
      description: 'There was a problem with your request.',
      variant: 'warning',
    })
  }
  publicLoading.value = false
  saveCacheProject.value = false
}

const loading = ref(false)
watchEffect(async () => {
  if (user.value) {
    loading.value = true
    loginForm.value = false
    if (store.user == null || store.user.supabase_uid != user.value.id) {
      const data = await getAccount() // Wait for the promise to resolve
      if (data) {
        if (data.avatar_url == null) {
          let user1 = {
            first_name: data?.first_name,
            last_name: data?.last_name,
            id: data?.id,
            avatar_url: user.value.user_metadata.avatar_url,
            supabase_uid: data?.supabase_uid,
            email: data?.email,
          }
          const data1 = await $fetch('/api/users/update', {
            method: 'post',
            body: user1,
          })
          data.avatar_url = data1?.avatar_url
        }
        loading.value = false
        loginForm.value = false
        if (store.elements.length > 0) {
          saveCacheProject.value = true
        }

        store.setUser(data)
      } else {
        let first_name = ''
        let last_name = ''
        if (user.value.user_metadata.full_name) {
          let name_parts = user.value.user_metadata.full_name.split(' ')
          first_name = name_parts.slice(0, -1).join(' ')
          last_name = name_parts[name_parts.length - 1]
        } else if (user.value.user_metadata.first_name) {
          first_name = user.value.user_metadata.first_name
          last_name = user.value.user_metadata.last_name
        }
        try {
          const { data, error } = await $fetch('/api/users/create', {
            method: 'post',
            body: {
              supabase_uid: user.value.id,
              first_name: first_name,
              last_name: last_name,
              email: user.value.email,
              avatar_url: user.value.user_metadata.avatar_url,
            },
          })
        } catch (error) {
          console.log(error)
        }
        const data2 = await getAccount() // Wait for the promise to resolve
        if (data2) {
          store.setUser(data2)
          loading.value = false
          loginForm.value = false
        } else {
          loading.value = false
          loginForm.value = false
        }
      }
      // loginForm.value = false
      colorMode.preference = store.user.appearance
      if (store.currentProject == null && store.user?.projects.length > 0) {
        store.currentProject = store.user.projects[0]
      }
    }
    if (
      store.user.supabase_uid == user.value.id &&
      store.user &&
      store.teamInvite
    ) {
      teamInvitation(store.teamInvite)
    }
  }

  loading.value = false
  if (store.user?.lemon_customer_id) {
    const { data: customer } = await useFetch(
      `https://api.lemonsqueezy.com/v1/customers/${store.user?.lemon_customer_id}`,
      {
        headers: {
          Accept: 'application/vnd.api+json',
          'Content-Type': 'application/vnd.api+json',
          Authorization: `Bearer ${config.public.lemonsqueezySecretKey}`,
        },
      }
    )
    if (customer) {
      customerPortal.value =
        customer.value?.data.attributes?.urls.customer_portal
      store.billing = customerPortal.value
    }
  }
})
const getUser = async () => {
  const user = await $fetch(`/api/users/${store.user.supabase_uid}`)
  if (user) {
    store.setUser(user)
  }
}
async function createProject(project) {
  try {
    return $fetch('/api/project/create', {
      method: 'post',
      body: project,
    })
  } catch (error) {
    console.log(error)
  }
}
const getSettings = async () => {
  const setting = await $fetch('/api/admin/settings')
  settings.value = setting
  store.settings = setting
}
const customerPortal = ref()
watch(store, () => {
  if (user.value && store.user) loginForm.value = false
  else if (store.showLogin == true) loginForm.value = true
})
if (store.user && store.user.current_plan == null) {
  console.log('hello')
  navigateTo('/pricing')
}
const teamInvitation = async (slug) => {
  const teamUpdate = await $fetch('/api/team/confirm', {
    method: 'post',
    body: {
      userId: store.user?.id,
      teamSlug: slug,
      access_type: 'Can Edit',
    },
  })
  if (teamUpdate == 'Created') {
    getUser()
    setTimeout(() => {
      toast({
        title: 'Congrats you have been added to a new team.',
        // description: 'There was a problem with your request.',
        variant: 'success',
      })
    }, 1000)
  }
  store.teamInvite = null
}
onMounted(async () => {
 
  store.codeEditor = false
  store.project = 'Untitled'
  getSettings()
  let { data } = await $fetch('/api/pricings')
  store.pricings = data
  if (route.query.team) {
    if (user.value && store.user) {
      teamInvitation(route.query.team)
    } else {
      store.teamInvite = route.query.team
    }
  }
  if (store.currentProject == null && store.user?.projects.length > 0) {
    store.currentProject = store.user.projects[0]
  }
  if (route.query.project) {
    showPrompt.value = false
    let project = await $fetch('/api/project', {
      params: {
        slug: route.query.project,
      },
    })
    if (project) {
      if (store.user) {
        store.currentProject = project
      }

      store.elements = []
      let tables = project.tables.map((p) => {
        store.elements.push(JSON.parse(p))
      })
      store.project = project.name
    } else {
      if (store.currentProject == null && store.user.projects.length > 0) {
        store.currentProject = store.user.projects[0]
      }
    }
  }
})

const collaborators = computed(() => {
  let a = []
  if (store.collaborates.length > 0) {
    store.collaborates.map((e) => {
      let user = store.currentCompany.users.find((c) => c.user.email == e)

      if (user) {
        a.push(user.user)
      }
    })
  }

  return a
})


</script>
<style scoped>
body {
  background-color: #fff;
  color: rgba(0, 0, 0, 0.8);
}
.dark-mode body {
  background-color: #091a28;
  color: #ebf4f1;
}
.sepia-mode body {
  background-color: #f1e7d0;
  color: #433422;
}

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
.avatar-wrap {
  width: 50px;
  height: 50px;
  position: relative;
}
.avatar {
  vertical-align: middle;
  width: 50px;
  height: 50px;
  border-radius: 50%;
}

.avatar-wrap span {
  position: absolute;
  bottom: 0;
  right: 0;
  background: deepskyblue;
  border-radius: 100%;
  color: #fff;
  width: 15px;
  height: 15px;
  text-align: center;
  font-size: 10px;
  line-height: 15px;
}
</style>
