import { PrismaClient } from '@prisma/client'
import users from '../users'
const client = new PrismaClient()

export default defineEventHandler(async (event) => {
  const  team  = await readBody(event) 
team.slug = Math.random().toString(20).substr(2, 10)

  const createdTeam = await client.dbtool_team.create({
    data: team,
  })
  return createdTeam
})
