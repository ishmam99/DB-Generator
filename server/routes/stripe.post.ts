import Stripe from "stripe";
const config = useRuntimeConfig()
const stripe = new Stripe(config.public.stripeSecretKey, null)
export default defineEventHandler(async (event) => {
  const { lookup_key ,user} = await readBody(event)

  const customerEmail = user
//  const client = useSupabaseClient()
  const price = await stripe.prices.retrieve(lookup_key)

  let shouldUpdateUser = false
const customers = await stripe.customers.list({
  email: user,
})
  let customer = null;
  if (customers.data.length == 0) {
    shouldUpdateUser = true
    customer = await stripe.customers.create({ email: customerEmail })
  }
  else
    customer = customers.data[0]
  const session = await stripe.checkout.sessions.create({
    billing_address_collection: 'auto',
    line_items: [
      {
        price: price.id,
        quantity: 1,
      },
    ],
    mode: 'subscription',
    success_url: `${config.public.appDomain}/subscribe/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${config.public.appDomain}pricing/`,
    customer: customer.id,
  })

  return session.url
  // await sendRedirect(event, session.url)
})
