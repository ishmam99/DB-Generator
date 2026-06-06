import { PrismaClient } from '@prisma/client'
import { defineEventHandler, readBody } from 'h3'
const client = new PrismaClient()
export default defineEventHandler(async (event) => {
  if (event.req.method !== 'POST') {
    return {
      success: false,
      message: 'Method Not Allowed',
    }
  }
  const body = await readBody(event)
try{
    const update = await client.dbtool_lemonsqueezy_membership.update({
      where: {
        subscription_id:
         String(body.data.attributes.first_subscription_item.subscription_id),
        lemon_customer_id: String(body.data.attributes.customer_id),
      },
      data: {
        status: body.data.attributes.status_formatted,
      },
    })

  return { success: true, message: 'Success' }
   } catch (error) {
    return { success: false, message: error }
  }
})

