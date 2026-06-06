import { PrismaClient } from '@prisma/client'
import moment from 'moment'
const client = new PrismaClient()
export default defineEventHandler(async (event) => {
  const user = await readBody(event)
  let record = null
  const existingRecord = await client.dbtool_ai_token_history.findFirst({
    where: {
      user_id: user,
      month: moment().format('M Y'),
    },
  })
   if (existingRecord) {
     // Record exists, increment the tokens_used field
    record = await client.dbtool_ai_token_history.update({
       where: {
         id: existingRecord.id,
       },
       data: {
         token: {
           increment: 1,
         },
       },
     })
   } else {
     // Record does not exist, create a new one
    record = await client.dbtool_ai_token_history.create({
       data: {
         user_id: user,
         token: 1,
         month: moment().format('M Y'),
         // Assuming createdAt and updatedAt are handled automatically
       },
     })
   }
  return {record}
})
