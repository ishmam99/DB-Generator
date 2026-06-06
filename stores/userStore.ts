import { isNode } from '@vue-flow/core'
import { defineStore } from 'pinia'
export const useUserStore = defineStore({
  id: 'user',
  state: () => ({
    user: null, // Initialize user as null
    currentCompany: null,
    currentProject: null,
    billing: null,
    elements: [],
    pricings: [],
    collaborates: [],
    cachedTable: [],
    project: 'Untitled',
    sql: '',
    generateAI: false,
    saveAvailable: false,
    codeEditor: false,
    generate: false,
    exportSqlData: false,
    exportTextData: false,
    exportPdfData: false,
    exportJsonData: false,
    importSqlData: false,
    settings: null,
    teamInvite: null,
    showLogin: false,
    showPricing: false,
    projectSwitching: false,
    saveNow: true,
    realTimeUpdate : false,
    saving : false
  }),
  actions: {
    setUser(user) {
      this.user = user
      if (user.teams.length > 0)
      {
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
    setProject(project) {
      this.currentProject = project
      if (project && project.tables ) {
        this.elements = []
        project?.tables?.map((table) => {
          this.elements.push(JSON.parse(table))
        
        })
      }
    },
    clearUser() {
      ;(this.user = null), (this.currentProject = null)
    },
    updateProjectName(data) {
      this.project = data
    },

    addTableData(id, data) {
      const element = this.elements.find((el) => el.id === id)

      if (element) {
        element.data = data
      }
    },
    add(data) {
      this.elements.push(data)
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
    toggleClass() {
      this.elements.forEach(
        (el) => (el.class = el.class === 'light' ? 'dark' : 'light')
      )
    },
    updatePosition() {
      this.elements.forEach((el) => {
        if (isNode(el)) {
          el.position = {
            x: Math.random() * 400,
            y: Math.random() * 400,
          }
        }
      })
    },
  },
  persist: {
    storage: persistedState.localStorage,
  },
})
