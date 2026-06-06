import { PrismaClient } from '@prisma/client'

const client = new PrismaClient()

export default defineEventHandler(async (event) => {
  const { slug } = getQuery(event)
  const projectData = await readBody(event)
// return slug
  const project = await client.dbtool_project.findUnique({
    where: {
      slug: projectData.slug,
    },
    include: {
      team: true,
    },
  })
  return project
})
