# Nuxt 3 Minimal Starter

Look at the [Nuxt 3 documentation](https://nuxt.com/docs/getting-started/introduction) to learn more.

## Setup

Make sure to install the dependencies:

```bash
# npm
npm install

# pnpm
pnpm install

# yarn
yarn install

# bun
bun install
```

## Development Server

Start the development server on `http://localhost:3000`:

```bash
# npm
npm run dev

# pnpm
pnpm run dev

# yarn
yarn dev

# bun
bun run dev
```

## Production

Build the application for production:

```bash
# npm
npm run build

# pnpm
pnpm run build

# yarn
yarn build

# bun
bun run build
```

Locally preview production build:

```bash
# npm
npm run preview

# pnpm
pnpm run preview

# yarn
yarn preview

# bun
bun run preview
```

## ENV File Setup

```bash
# generate .env file
cp .env.example .env

```

## Supabase Setup 
Update Supabase url from supabse project -> settings -> API -> Project Url to .env file
Update Supabase key from  supabse project -> settings -> API -> Project API keys to .env file
Update SUPABASE_SERVICE_KEY key from  supabse project -> settings -> API -> Project API keys .env file

Add database url from supabse project -> settings -> Database -> Connection String -> URI .env file

## Prisma Setup 
```bash
# generate db schema
npx prisma db pull
npx prisma generate

```
 
## STRIPE Setup 

Add stripe secret key to env STRIPE_SECRET_KEY variable
## SENDGRID Setup 

Add Sendgrid secret key to env SENDGRID_API_KEY variable

## LEMONSQUEEZY Setup 

Add LEMONSQUEEZY API key to env LEMONSQUEEZY_API_KEY variable
add webhook to LEMONSQUEEZY 
webhook 1 : APP-DOMAIN/api/lemonsqweezy 
EVENTS
(subscription_cancelled
subscription_resumed
subscription_expired
subscription_paused
subscription_unpaused)
webhook 2 : APP-DOMAIN/api/lemonsqweezy-create
EVENTS
(subscription_created)

## OPENAI Setup 

Add OPENAI API key to env OPEN_AI_API_KEY variable

## OAuth Setup 
Go to supabase Authentication -> Providers -> enable -> add credential from providers 

Example : For github go to github settings and Developer option -> OAuth , Add new OAuth or update existing 


## To upload the project on vercel
Create a vercel project
Add the repositiory to the project
Set build Module to NUXT
deploye project# DB-Generator
