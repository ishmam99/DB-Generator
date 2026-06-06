import Stripe from 'stripe'

const config = useRuntimeConfig()
const stripe = new Stripe(config.public.stripeSecretKey, null)
export default defineEventHandler(async (event) => {
  const balance = await stripe.balance.retrieve()
  const transactions = await stripe.balanceTransactions.list({
    expand: ['data.source'],
  })
  const subscriptions = await stripe.subscriptions.list({})
  balance.transactions = transactions.data
  balance.subscriptions = subscriptions.data
  return balance
})
