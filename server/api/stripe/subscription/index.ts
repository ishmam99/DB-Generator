import Stripe from 'stripe'

const config = useRuntimeConfig()
const stripe = new Stripe(config.public.stripeSecretKey, null)
export default defineEventHandler(async (event) => {
  const customer_id = getQuery(event)
  
  let prices = []
    const {data:subscriptions} = await stripe.subscriptions.list({
      customer: customer_id.customer,
    })
  for (let
    subscription of subscriptions) {
       const product = await stripe.products.retrieve(subscription.plan.product)
       subscription.product = product // Attach product data to the subscription object
       
     }
    return  subscriptions
})
