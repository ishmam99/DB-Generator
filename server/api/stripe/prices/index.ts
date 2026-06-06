import Stripe from 'stripe'

const config = useRuntimeConfig()
const stripe = new Stripe(config.public.stripeSecretKey, null)
export default defineEventHandler(async (event) => {
    const prices = await stripe.prices.list({
      active:true,
    expand: ['data.product'], 
  })
    return  prices.data
})
