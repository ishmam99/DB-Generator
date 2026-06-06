import Stripe from 'stripe'

const config = useRuntimeConfig()
const stripe = new Stripe(config.public.stripeSecretKey, null)
export default defineEventHandler(async (event) => {
  const customer_id = getQuery(event)
//  return customer_id.customer
    const prices = await stripe.subscriptions.list({
       customer:customer_id.customer,
    
    })
    return  prices.data
})
