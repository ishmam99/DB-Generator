<script setup lang="ts">
import { useToast } from '@/components/ui/toast/use-toast'
import { Loader2, Loader2Icon, MinusIcon, PlusIcon } from 'lucide-vue-next'
import { ref } from 'vue'
const runtimeConfig = useRuntimeConfig()
const { toast } = useToast()
const store = useUserStore()

const selectedTeam = ref()
const open = ref(false)
const showNewProjectDialog = ref(false)
const loading = ref(false)
const sending = ref(false)
const showTeamForm = ref(false)
const project1 = ref()
const invitationEmail = ref()
const deleteProjectDialog = ref(false)

const team = {
  name: '',
  type: '',
  userId: store.user.id,
  users: {
    create: {
      userId: store.user.id,
    },
  },
}
const createTeam = async () => {
  loading.value = true

  try {
    const data = await $fetch('/api/team/create', {
      method: 'post',
      body: team,
    })
    store.currentCompany = data
    data.projects = []
    teams.value.push(data)
    loading.value = false
    toast({
      title: 'Team created Successfully',
      variant: 'success',
    })
    selectedTeam.value = data
    // store.currentCompany = data
  } catch (error) {
    loading.value = false
    console.log(error)
    toast({
      title: 'Uh oh! Something went wrong.',
      description: 'There was a problem with your request.',
      variant: 'destructive',
    })
  }
  getUser()
  showTeamForm.value = false
}
const teams = computed(() => store.user?.teams)
const currentplan = computed(() => {
  const plan = store.user?.current_plan?.status == 'Active'
    ? store.pricings.find(e => e.name == store.user?.current_plan?.plan_name)
    : store.pricings.find(e => e.name == 'Free')
  return plan || { name: 'Free', teamMembersAllowed: 0 }
})
const getUser = async () => {
  const user = await $fetch(`/api/users/${store.user?.supabase_uid}`)
  if (user) {
    store.setUser(user)
    loading.value = false
    deleteProjectDialog.value = false
    // deleteTeamDialog.value = false
  }
}
const inviteUser = async () => {
  sending.value = true

  if (invitationEmail.value === store.user.email) {
    toast({
      title: 'Can not send invitation to your self.',
      description: 'There was a problem with your request.',
      variant: 'warning',
    })
    sending.value = false
    return false
  }
  if (
    currentplan.value.teamMembersAllowed == 'Unlimited' ||
    currentplan.value.teamMembersAllowed > store.currentCompany.users.length
  ) {
    let msg = {
      personalizations: [
        {
          to: [
            {
              email: invitationEmail.value,
              name: 'Name',
            },
          ],
        },
      ],
      from: {
        email: 'support@db.tools',
        name: 'DB Tools',
      },
      subject: 'Team Invitation',
      content: [
        {
          type: 'text/plain',
          value: 'Team Invitation',
        },
        {
          type: 'text/html',
          value: `
          <div style="font-family: 'Arial', sans-serif; max-width: 600px; margin: 0 auto; background-color: #ffffff; padding: 20px; border-radius: 8px; box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);">
            <h1 style="color: #2892f8; text-align: center; font-size:20px">Welcome to DB tools </h1>
            <h2 style="color: #333333; text-align: center;">Invitation to ${store.currentCompany.name}</h2>
            <p style="color: #666666; font-size: 16px; text-align: center;">${store.user.first_name} invited you to join on a team named ${store.currentCompany.name}. To Join this team please follow the given link bellow</p>
           <div style=" display: flex;justify-center:">
            <a href="${runtimeConfig.public.appDomain}?team=${store.currentCompany.slug}" style="display: inline-block; padding: 10px 20px; background-color: #3498db; color: #ffffff; text-decoration: none; border-radius: 4px; margin-top: 20px;">Join Now</a>
            </div>
          </div>
        `,
        },
      ],
    }
    try {
      const check = await $fetch('/api/team/membercheck', {
        method: 'post',
        body: {
          email: invitationEmail.value,
          teamId: store.currentCompany.id,
        },
      })
      if (!check) {
        const data = await $fetch('/api/team/email_invite', {
          method: 'post',
          body: msg,
        })
        toast({
          title: 'Invitation Request Sent Successfully',
          variant: 'success',
        })
      } else {
        toast({
          title: 'Uh oh! Something went wrong.',
          description: 'This email user already a member to the team.',
          variant: 'warning',
        })
      }
    } catch (error) {
      toast({
        title: 'Uh oh! Something went wrong.',
        description: 'There was a problem with your request.',
        variant: 'destructive',
      })
    }
  } else {
    toast({
      title: 'Member Invitation failed !!',
      description:
        'Your allowed team members limit exceeded . Please Upgrade your plan for more members',
      variant: 'destructive',
    })
  }
  invitationEmail.value = ''
  sending.value = false
}
</script>

<template>
  <div class="bg-transparent dark:text-white">
    <div class="px-4 py-5 sm:px-6">
      <h2
        id="timeline-title"
        class="text-lg flex gap-3 items-center font-medium text-gray-900 dark:text-gray-100 mb-2"
      >
        <span
          class="inline-flex items-center px-2.5 py-0.5 rounded-md text-sm font-medium bg-blue-100 text-blue-800 mr-2"
        >
          PRO
        </span>

        My Team
        <Button
          v-if="
            store.user.current_plan?.status == 'Active' &&
            teams.filter((e) => e.userId == store.user.id).length == 0
          "
          @click="showTeamForm = !showTeamForm"
          class="px-1"
        >
          <PlusIcon v-if="!showTeamForm" />
          <MinusIcon v-else />
        </Button>
      </h2>
      <p class="mt-1 max-w-2xl text-sm text-gray-500 dark:text-gray-200">
        Manage your teams here.
      </p>
    </div>
    <div v-if="store.user.current_plan?.status == 'Active' || teams.length > 0">
      <div v-if="showTeamForm" class="px-4 py-6 sm:px-6">
        <div class="flex space-x-3">
          <div class="min-w-0 flex-1">
            <form @submit.prevent="createTeam">
              <div>
                <div>
                  <Label class="py-3">Create Team</Label>

                  <div class="mt-1 flex rounded-md shadow-sm">
                    <Input
                      required
                      type="text"
                      v-model="team.name"
                      placeholder="My New DB Schema"
                    />
                  </div>
                </div>
              </div>
              <div class="mt-3 flex items-center justify-between">
                <Button
                  type="submit"
                  class="w-full inline-flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 ml-auto my-3"
                  name="add_domain"
                  :disabled="loading"
                >
                  Create <Loader2Icon class="animate-spin" v-if="loading" />
                </Button>
              </div>
            </form>
          </div>
        </div>
      </div>
      <div
        v-if="store.user.teams.length > 0"
        class="border-t border-gray-200 px-4 py-3 sm:px-6"
      >
        <p class="text-lg flex gap-5 justify-between">
          <Select v-model="store.currentCompany">
            <SelectTrigger class="w-full">
              <SelectValue placeholder="Select a Team" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectLabel>Teams</SelectLabel>
                <SelectItem v-for="team in teams" :value="team">
                  {{ team.name }}
                </SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>

          <span
            >{{ store.currentCompany?.users?.length }}/{{
              currentplan?.teamMembersAllowed ?? 0
            }}</span
          >
        </p>

        <div class="flow-root mt-5">
          <ul class="divide-y divide-gray-200">
            <li v-for="team in store.currentCompany?.users">
              <div class="flex items-center space-x-0 py-2">
                <Avatar class="h-10 w-10 hidden sm:flex mr-3" v-if="team.user">
                  <AvatarImage
                    v-if="team.user?.avatar_url"
                    :src="team.user?.avatar_url"
                    alt="@shadcn"
                  />
                  <AvatarFallback>{{
                    team.user?.first_name[0] + team.user?.last_name[0]
                  }}</AvatarFallback>
                </Avatar>
                <div class="flex-1 min-w-0">
                  <p
                    class="text-sm font-medium text-gray-700 dark:text-gray-200 truncate"
                  >
                    {{ team.user.first_name }} {{ team.user.last_name }}
                  </p>
                </div>
                <div>
                  <div class="flex items-center gap-2">
                    <button
                      class="inline-flex items-center px-1 py-1 border border-transparent text-xs font-medium rounded text-red-500 hover:text-red-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
                      type="submit"
                      name="project"
                      value="Delete"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        class="h-4 w-4"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          stroke-width="2"
                          d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                        ></path>
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            </li>
          </ul>
        </div>
      </div>
      <div v-if="store.user.teams.length > 0" class="px-4 py-6 sm:px-6">
        <div class="flex space-x-3">
          <div class="min-w-0 flex-1">
            <Label class="py-3">Add Member</Label>
            <form
              @submit.prevent="inviteUser"
              class="flex justify-between gap-4 py-4 items-center"
            >
              <Input
                id="username"
                type="email"
                required
                v-model="invitationEmail"
                placeholder="Enter an email to send invitation"
                class=""
              />
              <Button :disabled="sending">
                <Loader2 v-if="sending" class="w-4 h-4 mr-2 animate-spin" />
                Invite</Button
              >
            </form>
          </div>
        </div>
      </div>
      <div v-else>
        <p class="text-center text-gray-400">No Teams Selected</p>
      </div>
    </div>
    <div v-else>
      <PricingSlider
        v-if="useUserStore().settings.subscription_type == 'Lemonsqueezy'"
      />
    </div>
  </div>
</template>
