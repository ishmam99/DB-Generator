import { PrismaClient } from '@prisma/client'

const client = new PrismaClient()

export default defineEventHandler(async (event) => {
   const id =  event.context.params?.id

  const projectData = await readBody(event)
  // return {projectData}
  const project = await client.dbtool_project.update({
    where: {
      id: Number(id),
    },
    data: {
      tables: projectData,
    },
    include: {
      team: true,
    },
  })
  return project
})
