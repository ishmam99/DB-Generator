import Stripe from 'stripe'

const config = useRuntimeConfig()
const stripe = new Stripe(config.public.stripeSecretKey, null)
export default defineEventHandler(async (event) => {
  const product_id = <string>getRouterParam(event, 'supabase_uid')
  const product = await stripe.products.retrieve(
    product_id)
  return product
})
