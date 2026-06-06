import Stripe from "stripe";
const config = useRuntimeConfig()
const stripe = new Stripe(config.public.stripeSecretKey, null)
export default defineEventHandler(async (event) => {
  const { price_id, user_email } = await readBody(event)

  
//  const client = useSupabaseClient()
  // const price = await stripe.prices.retrieve(lookup_key)

  let shouldUpdateUser = false
const customers = await stripe.customers.list({
  email: user_email,
})
  let customer = null;
  if (customers.data.length == 0) {
    shouldUpdateUser = true
    customer = await stripe.customers.create({ email: user_email })
  }
  else
    customer = customers.data[0]
  const session = await stripe.checkout.sessions.create({
    billing_address_collection: 'auto',
    line_items: [
      {
        price: price_id,
        quantity: 1,
      },
    ],
    mode: 'subscription',
    success_url: `${config.public.appDomain}/subscribe/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${config.public.appDomain}/subscribe/cancel`,
    customer: customer.id,
  })

  // return {  session }
  await sendRedirect(event, session.url)
})

// export default defineEventHandler(async (event) => {
//   const { priceId } = await readBody(event)
//   try {
//     const session = await stripe.checkout.sessions.create({
//       billing_address_collection: 'auto',
//       line_items: [
//         {
//           price: priceId,
//           quantity: 1,
//         },
//       ],
//       mode: 'subscription',
//       success_url: `${config.public.appDomain}/subscribe/success?session_id={CHECKOUT_SESSION_ID}`,
//       cancel_url: `${config.public.appDomain}/subscribe/cancel`,
//     })
//     return session
//     // res.json({ sessionId: session.id })
//   } catch (error) {
//     // res.status(500).json({ error: error.message })
//   }
// })