import { PrismaClient } from '@prisma/client'
const client = new PrismaClient()

export default defineEventHandler(async (event) => {
  const teamData = await readBody(event)
   const team = await client.dbtool_team.findFirst({
     where: {
       slug: teamData.teamSlug,
     },
   })
   if (team) {
     const findExist = await client.dbtool_team_users.findFirst({
       where: {
         userId: teamData.userId,
         teamId: team.id,
       },
     })
     if (findExist == null) {
       const createdTeam = await client.dbtool_team_users.create({
         data: {
           userId: teamData.userId,
           teamId: team.id,
           access_type: teamData.access_type,
         },
       })
       return 'Created'
     }
     else
       return { team, findExist }
   } else return false
})
