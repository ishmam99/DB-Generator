import { PrismaClient } from '@prisma/client'
import moment from 'moment'
import { useUserStore } from '~/stores/userStore'
const config = useRuntimeConfig()

const client = new PrismaClient()
export default defineEventHandler(async (event) => {
  const stripeData = await readBody(event)
  
  
 
 const data = await client.dbtool_stripe_membership.create({
   data: stripeData,
 })
 const us = await client.dbtool_user.update({
   where: {
     id: stripeData.user_id,
   },
   data: {
     stripe_customer_id: stripeData.stripe_customer_id,
     plan_valid_till: stripeData.valid_till,
     current_plan_stripe: stripeData.stripe_subscription_id,
   },
 })
return data
 
})
