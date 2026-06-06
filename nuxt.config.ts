// https://nuxt.com/docs/api/configuration/nuxt-config

export default defineNuxtConfig({
  target: 'server',
  css: ['~/assets/css/tailwind.css'],
  postcss: {
    plugins: {
      tailwindcss: {},
      autoprefixer: {},
    },
  },
  devtools: { enabled: true },
  modules: [
    '@nuxtjs/tailwindcss',
    '@nuxtjs/supabase',
    '@unlok-co/nuxt-stripe',
    '@nuxtjs/color-mode',
    '@vueuse/nuxt',
    '@pinia/nuxt',
    '@pinia-plugin-persistedstate/nuxt',
    '@nuxt/content',
    'nuxt-monaco-editor',
    'nuxt-chatgpt',
    'nuxt-lodash',
  ],
  chatgpt: {
    apiKey: process.env.OPEN_AI_API_KEY,
  },
  monacoEditor: {
    // These are default values:
    dest: '_monaco',
    locale: 'en',
    componentName: {
      codeEditor: 'MonacoEditor',
      diffEditor: 'MonacoDiffEditor',
    },
  },
  pinia: {
    storesDirs: ['./stores/**', './custom-folder/stores/**'],
  },
  supabase: {
    redirectOptions: {
      login: '/',
      callback: '/confirm',
      exclude: [
       
        '/',
        '/changelog',
        '/terms',
        '/blog',
        '/pricing',
        '/contact',
        '/about',
        
      ],
    },
  },
  colorMode: {
    preference: 'light', // default value of $colorMode.preference
    fallback: 'light', // fallback value if not system preference found
    hid: 'nuxt-color-mode-script',
    globalName: '__NUXT_COLOR_MODE__',
    componentName: 'ColorScheme',
    classPrefix: '',
    classSuffix: '',
    storageKey: 'nuxt-color-mode',
  },

  runtimeConfig: {
    private: {},
    public: {
      supabase_url: process.env.SUPABASE_URL,
      supabase_key: process.env.SUPABASE_KEY,
      appDomain: process.env.APP_DOMAIN,
      stripeSecretKey: process.env.STRIPE_SECRET_KEY,
      lemonsqueezySecretKey: process.env.LEMONSQUEEZY_API_KEY,
      SENDGRID_API_KEY: process.env.SENDGRID_API_KEY,
    },
  },
  app: {
    head: {
      htmlAttrs: {
        lang: 'en',
      },
      title: ' Create Database Schemas With AI',
      link: [
        { rel: 'canonical', href: 'https://makemydb.com' },
        {
          rel: 'apple-touch-icon',
          sizes: '180x180',
          href: '/apple-touch-icon.png',
        },
        {
          rel: 'icon',
          type: 'image/png',
          sizes: '32x32',
          href: '/favicon-32x32.png',
        },
        {
          rel: 'icon',
          type: 'image/png',
          sizes: '16x16',
          href: '/favicon-16x16.png',
        },
        { rel: 'manifest', href: '/site.webmanifest' },
      ],
      meta: [
        {
          hid: 'description',
          name: 'description',
          content:
            'Transform your database design and SQL generation with an intuitive GUI. DB Tool is the ultimate tool for efficient schema creation and query simplification.',
        },
        {
          hid: 'keywords',
          name: 'keywords',
          content:
            'Create Database Schemas, AI Database Generator, Schema AI Tool, Database Schema Generator, ER Schema AI, Relational Schema AI, DBML Visualizer, DBML Editor, DBML to SQL, SQL Generation, GUI Database Tools, Schema Creation, Database Management, ERD Generator, Database Modeling Tool, AI-Assisted Database Design, DBML Syntax, Database Diagram, SQL Query Simplification, Visual Database Designer,Create, Database ,Schemas, With ,AI,ai database generator free,ai schema generator,best ai for database design,schema ai tool,database schema generator,ai database example,er schema ai,relational schema ai, dbml visualizer, dbml example, dbml file, dbml meal, dbml online, dbml diagram, dbml tutorial, dbml io, dbml file, dbml meal, dbml visualizer, dbml to sql, dbml syntax, dbml online, dbml full form, dbml renderer, dbml editor, dbml one to one, how to update dbml file in c#, visual studio dbml designer, prisma- dbml - generator, sql to dbml converter onlinemakemydb, MakeMyDB, database, Database, DATABASE, dbml, DBML, db, DB, dbdesigner, dbdesigner.io, database design, dbtool, db tool, DB tool, dbtool.com, dbdiagram, dbdiagram.io, SQL generation, GUI tools, schema creation, database management',
        },
        {
          hid: 'og:title',
          property: 'og:title',
          content: ' Create Database Schemas With AI', // Open Graph title
        },
        {
          hid: 'author',
          name: 'author',
          content: 'Ishmam Bin Azim , Simple Company',
        },
        {
          hid: 'og:description',
          property: 'og:description',
          content:
            'Transform your database design and SQL generation with an intuitive GUI. Your App Name is the ultimate tool for efficient schema creation and query simplification.', // Open Graph description
        },
        {
          hid: 'og:image',
          property: 'og:image',
          content: 'https://makemydb.com/img/og.png', // Replace with the URL of your Open Graph image
        },
        {
          hid: 'twitter:card',
          name: 'twitter:card',
          content: 'summary_large_image',
        },
        {
          hid: 'twitter:title',
          name: 'twitter:title',
          content: ' Create Database Schemas With AI', // Twitter title
        },
        {
          hid: 'twitter:description',
          name: 'twitter:description',
          content:
            'Transform your database design and SQL generation with an intuitive GUI. Your App Name is the ultimate tool for efficient schema creation and query simplification.', // Twitter description
        },
        {
          hid: 'twitter:image',
          name: 'twitter:image',
          content: 'https://makemydb.com/img/og.png', // Replace with the URL of your Twitter image
        },
      ],
      script: [
        {
          src: 'https://app.lemonsqueezy.com/js/lemon.js',
          defer: true,
        },
      ],
    },
  },
  components: [
    {
      path: '~/components',
      pathPrefix: false,
      // this is required else Nuxt will autoImport `.ts` file
      extensions: ['.vue'],
      // // prefix for your components, eg: UiButton
      // prefix: 'Ui',
    },
  ],
})
