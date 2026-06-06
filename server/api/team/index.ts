import { PrismaClient } from '@prisma/client'
const client = new PrismaClient()
export default defineEventHandler(async (event) => {
  const teams = await client.dbtool_team.findMany()
  return teams
})
