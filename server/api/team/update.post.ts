import { PrismaClient } from '@prisma/client'
import users from '../users'
const client = new PrismaClient()

export default defineEventHandler(async (event) => {
  const  team  = await readBody(event) 
 

  const updatedTeam = await client.dbtool_team.update({
    where: {
      id: team.id,
    },
    data: team,
  })
  return updatedTeam
})
