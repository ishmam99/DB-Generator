import type { ColumnDef } from '@tanstack/vue-table'
import moment from 'moment'
import { Checkbox } from '@/components/ui/checkbox'
import SliderAction from '@/components/DataTableUserUpdate.vue'
import TeamSlider from '@/components/DataTableUserTeams.vue'
import TeamUsers from '@/components/DataTableTeamUsers.vue'
import Impersonate from '@/components/Impersonate.vue'
// This type is used to define the shape of our data.
// You can use a Zod schema here if you want.
export interface User {
  id: string
  app_metadata: object
  aud: string
  confirmation_sent_at: string
  confirmed_at: string
  created_at: string
  updated_at: string
  email_confirmed_at: string
  email: string
  identities: null
  last_sign_in_at: null
  phone: string | null
  role: string
  user_metadata:object,
  profile:object
}

export const columns: ColumnDef<User>[] = [
  {
    id: 'select',
    header: ({ table }) =>
      h(Checkbox, {
        checked: table.getIsAllPageRowsSelected(),
        'onUpdate:checked': (value) => table.toggleAllPageRowsSelected(!!value),
        ariaLabel: 'Select all',
      }),
    cell: ({ row }) =>
      h(Checkbox, {
        checked: row.getIsSelected(),
        'onUpdate:checked': (value) => row.toggleSelected(!!value),
        ariaLabel: 'Select row',
      }),
    enableSorting: false,
    enableHiding: false,
  },
  {
    accessorKey: 'profile.id',
    header: 'User ID',
  },
  {
    accessorKey: 'email',
    header: 'Email',
    cell: ({ row }) => {
      const user = row.original.profile

      return h('div', { class: 'relative' }, [
        h(TeamSlider, {
          user,
        }),
      ])
    },
  },
  {
    accessorKey: 'user_metadata.first_name',
    header: 'Full Name',
  },
  {
    accessorKey: 'profile.teams.length',
    header: 'Companies',
    cell: ({ row }) => {
      if (row.original.profile?.teams.length > 0) {
        const teams = row.original.profile?.teams[0]
        const team = teams.team
        return h('div', { class: 'relative' }, [
          h(TeamUsers, {
            team,
          }),
        ])
      } else return 'NA'
    },
  },

  {
    accessorKey: 'created_at',
    header: () => h('div', 'Sign up date'),
    cell: ({ row }) => {
      const formatted = moment(row.getValue('created_at')).format(
        'MMM Do, YYYY'
      )

      return h('div', { class: 'font-medium' }, formatted)
    },
  },
  {
    accessorKey: 'last_sign_in_at',
    header: () => h('div', 'Last Logged in'),
    cell: ({ row }) => {
      const formatted = moment(row.getValue('last_sign_in_at')).format(
        'Do, MMM Y'
      )

      return h('div', { class: 'font-medium' }, formatted)
    },
  },
  {
    accessorKey:
      'profile.stripe_membership_user_current_planTostripe_membership.name',
    header: 'Membership',
    cell: ({ row }) => {
      let t = ''
      const data = row.original

      if (data.profile?.current_plan?.plan_name)
        return h(
          'div',
          { class: 'font-medium' },
          data.profile?.current_plan?.plan_name
        )
      else
        return h(
          'div',
          { class: 'font-medium' },
          data.profile?.current_plan?.name
        )
      // let dom = h('div', { class: 'border rounded-md font-semibold p-1' }, t)
      // if (data.profile?.stripe_membership_user_current_planTostripe_membership)
      //   return h('div', { class: 'flex gap-1 items-center' }, [
      //     data.profile?.stripe_membership_user_current_planTostripe_membership
      //       ?.name,
      //     dom,
      //   ])
    },
  },
  {
    accessorKey: 'profile.currentMonthTokens',
    header: 'AI Tokens Used this month',
  },
  {
    id: 'actions',
    enableHiding: false,
    cell: ({ row }) => {
      const email = row.original.email

      return h(
        'div',
        { class: 'relative' },
        h(Impersonate, {
          email,
        })
      )
    },
  },
  // {
  //   id: 'actions',
  //   enableHiding: false,
  //   cell: ({ row }) => {
  //       const user = row.original.profile

  //     return h(
  //       'div',
  //       { class: 'relative' },
  //       h(SliderAction, {
  //         user
  //       })
  //     )
  //   },
  // },
]