import { defineStore } from 'pinia'

export const useNodeStore = defineStore({
  id: 'nodeStore',
  state: () => ({
    elements: [],
    user: null, // Initialize user as null
    currentCompany: null,
    currentProject: null,
  }),
  actions: {
    setUser(user) {
      this.user = user
      if (user.teams.length > 0) {
        this.currentCompany = user.teams[0]
      }
      if (user.projects.length > 0 && this.currentCompany == null) {
        this.currentProject = user.projects[0]
      } else if (user.teams.length > 0) {
        if (user.teams[0].projects?.length > 0 && this.currentCompany == null) {
          this.currentProject = user.teams[0].projects[0]
        }
      }
      if (this.currentProject) {
        this.setProject(this.currentProject)
      } else {
        this.setProject(user.projects[0])
      }
    },
    setCompany(company) {
      this.currentCompany = company
    },
    add(data) {
      this.elements.push(data)
    },
    setProject(project) {
      this.currentProject = project
      if (project && project.tables) {
        this.elements = []
        project.tables.map((table) => {
          this.elements.push(JSON.parse(table))
        })
      }
    },
    update(id, data) {
      const element = this.elements.find((el) => el.id === id)
      if (element) {
        element.label = data.label
        element.note = data.note
        element.data = data.data
        if (this.currentProject) {
          this.currentProject.tables = this.currentProject.tables.map((tab) => {
            let table = JSON.parse(tab)
            if (table.id == element.id) {
              return JSON.stringify(element)
            }
            return tab
          })
        }
      }
    },
    clearUser() {
      ;(this.user = null), (this.currentProject = null)
    },
  },
  persist: {
    storage: persistedState.localStorage,
  },
})
