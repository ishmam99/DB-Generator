import Stripe from 'stripe'

const config = useRuntimeConfig()
const stripe = new Stripe(config.public.stripeSecretKey, null)
export default defineEventHandler(async (event) => {
  const id = getQuery(event)
     
       const invoice = await stripe.invoices.retrieve(id.id)
      
    return  invoice
})
