import { PrismaClient } from '@prisma/client'
const client = new PrismaClient()

export default defineEventHandler(async (event) => {
  const data = await readBody(event)
  // return { team }

  const submitMessage = await client.contact_form.create({
    data: data,
  })
  return submitMessage
})
