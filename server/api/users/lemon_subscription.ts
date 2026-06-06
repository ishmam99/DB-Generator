import { PrismaClient } from '@prisma/client'
import moment from 'moment'
import { useUserStore } from '~/stores/userStore'
const config = useRuntimeConfig()

const client = new PrismaClient()
export default defineEventHandler(async (event) => {
  const lemonData = await readBody(event)
  
  
 
 const data = await client.dbtool_lemonsqueezy_membership.create({
   data: lemonData,
 })
 const us = await client.dbtool_user.update({
   where: {
     id: lemonData.user_id,
   },
   data: {
     lemon_customer_id: `${lemonData.lemon_customer_id}`,
     plan_valid_till: lemonData.valid_till,
     current_plan_lemon: lemonData.subscription_id,
   },
 })
return data
})
