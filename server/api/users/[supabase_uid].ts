import { PrismaClient } from "@prisma/client"
import moment from 'moment';
const client = new PrismaClient()
export default defineEventHandler(async (event) => {

  const supabase_uid = <string>getRouterParam(event, 'supabase_uid')
  const user = await client.dbtool_user.findFirst({
    where: {
      supabase_uid: supabase_uid,
    },
    include: {
      token_history:true,
      teams: {
        include: {
          team: {
            include: {
              projects: {
                include: {
                  team:true
                }
              },
              users: {
                include: {
                  user: true,
                },
              },
            },
          },
        },
      },
      projects: {
        include: {
          team: true,
        },
      },
      stripe_memberships: true,
      lemonsqueezy_membership:true
    },
  })
  // return { user }
  let teams = []
 if(user){
  if (user.teams && user.teams.length > 0) {
     teams = user.teams.map((team) => team.team)
  } 
  user.teams = teams
   const settings = await client.admin_settings.findFirst({
     where: {
       slug: 'db-tool',
     },
   })
  if (user.token_history.length > 0)
  {
     user.currentMonthTokens = user.token_history.find((e)=>e.month ==moment().format('M Y') )
   }
   else  user.currentMonthTokens = 0
 user.currentMonth = moment().format('MMM Y')
  if (settings.subscription_type == 'Lemonsqueezy')
  {
    let lemonPlan = user.lemonsqueezy_membership.find((e) => e.subscription_id == user.current_plan_lemon)
    if (lemonPlan)
    {
      user.current_plan = lemonPlan
    }
    else {
      user.current_plan = null
      // {
      //    name: 'Free',
      //    plan_name: 'Free',
      //    description: 'Get started with our basic features for individuals.',
      //    allowedFeatures: ['1 project', '1 team member'],
      //    notAllowedFeatures: ['Priority support', 'Advanced analytics'],
      //    actualPrice: 0,
      //    salePrice: 0,
      //    term: 'Lifetime',
      //    status: false,
      //    projectsAllowed: 1,
      //    teamMembersAllowed: 1,
      //    paymentUrl: 'https://lemonsqueezy.com/manage-your-plan',
      //  }
    }
    
    
  }
  else if (settings.subscription_type == 'Stripe')
   {
     user.current_plan = user?.current_plan_stripe
   }
   return user
   }
  else return false   
  // return user;
})