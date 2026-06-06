export const useEditorToGui = (
  store: object,
  elem: any,
  toast: any,
  fitView: any,
  updatePoss: any,
  loadingoverlay: any
) => {
  const getRandomInt = (min: number, max: number) =>
    Math.floor(Math.random() * (max - min + 1)) + min

  const types = ref([
    {
      name: 'Text',
      value: 'text',
    },
    {
      name: 'VARCHAR',
      value: 'varchar',
    },
    {
      name: 'Int',
      value: 'int',
    },
    {
      name: 'Date',
      value: 'date',
    },
    {
      name: 'Boolean',
      value: 'boolean',
    },

    {
      name: 'Decimal',
      value: 'decimal',
    },
    {
      name: 'Numeric',
      value: 'numeric',
    },

    {
      name: 'Double',
      value: 'double',
    },

    {
      name: 'Float',
      value: 'float',
    },
    {
      name: 'Tiny Int',
      value: 'tinyint',
    },
    {
      name: 'BIG Int',
      value: 'bigint',
    },

    {
      name: 'Time',
      value: 'time',
    },
    {
      name: 'TimeStamp',
      value: 'timestamp',
    },
    {
      name: 'DateTime',
      value: 'datetime',
    },
    {
      name: 'JSON',
      value: 'json',
    },
    {
      name: 'ENUM',
      value: 'enum',
    },
  ])
  const editorToGUI = (val: string) => {
    try {
      let elements = []
      const regex = /Table\s+(\w+)\s*{([\s\S]+?)}/gi
     const foreignStrain =
       /Ref\s*:\s*(\w+)\.(\w+)\s*<\s*(\w+)\.(\w+)(\s*\[.*?\])?/g
     
      let match
      let tables = []
      let foreigntables = []
      let oldTables = 0
      let index = 0
      const updatedElements = []
      const oldElements = []
      let id = 1
    
     
      while ((match = foreignStrain.exec(val)) !== null) {
      
        let [sourceTable, sourceColumn] = match[1].split('.')
        let [targetTable, targetColumn] = match[2].split('.')
        let ForeignKey = {
          sourceTable: match[1],
          sourceColumn: match[2],
          targetTable: match[3],
          targetColumn: match[4],
        }
        foreigntables.push(ForeignKey)
      }

      while ((match = regex.exec(val)) !== null) {
        let tableNote = null
        const tableName = match[1]
        let ch = updatedElements.find((e) => e == tableName)
        if (tableName == ch) {
          toast({
            title: 'Duplicate Table Name !!.',
            variant: 'warning',
          })
        } else {
          let tableData = []
          let tableId = ''
          if (store.currentProject != null) {
            tableId = `${store.currentProject.id}_node-${id}`
          } else tableId = `${store.project}_node-${id}`

          const tableName = match[1]
          const tableContent = match[2]
          let l = 0
          const lines = tableContent.split('\n')
          for (let i = 0; i < lines.length; i++) {
            const line = lines[i].trim()
            if (line) l++
          }
          updatedElements.push(tableName)
          tableData = {
            id: tableId,
            type: 'custom',
            label: tableName,
            projectId: store.currentProject ? store.currentProject?.id : null,
            note: '',
            extra: match[2],
            columns: l,
            data: [
              {
                name: 'Id',
                autoincrement: true,
                type: 'int',
                foreignKey: false,
                primaryKey: true,
                default: '',
                note: '',
              },
            ],
            position: {
              x: getRandomInt(600, 800),
              y: getRandomInt(-600, -800),
            },
          }
          tables.push(tableData)
          id++
        }
      }
      tables.map((table) => {
        const tableContent = table.extra
        const lines = tableContent.split('\n')

        let editorCols = []
        let editorCols2 = 0
        for (let i = 0; i < lines.length; i++) {
          const line = lines[i].trim()
          if (line) {
            const parts = line.split(/\s+(?=(?:(?:[^"]*"){2})*[^"]*$)/)
            let columnName = parts[0]
            if (
              columnName != 'ID' &&
              columnName != 'id' &&
              columnName != 'Id'
            ) {
              let columnType = parts[1]
              let columnOptions = null
              if (
                columnType == 'int' ||
                columnType == 'integer' ||
                columnType == 'INTEGER' ||
                columnType == 'INT' ||
                columnType == 'Int'
              ) {
                columnType = 'int'
              } else if (
                columnType == 'DATE' ||
                columnType == 'Date' ||
                columnType == 'date'
              ) {
                columnType = 'date'
              } else if (
                columnType == 'DATETIME' ||
                columnType == 'DateTime' ||
                columnType == 'datetime' ||
                columnType == 'Datetime'
              ) {
                columnType = 'datetime'
              } else {
                let t = types.value.find(
                  (e) =>
                    e.value.substring(0, 3) ==
                    columnType.toLowerCase().substring(0, 3)
                )
                if (t) {
                  columnType = t.value
                }
              }

              if (columnName == 'Note:') {
                let nt = parts[1].replace(/^[\/"]+|[\/"]+$/g, '')
                table.note = nt
              } else {
                editorCols.push(columnName)
                const match = columnType.match(/\((\d+)\)/)
                const columnLength = match ? match[1] : ''
                if (parts.length > 2 && parts[2] != 'pk') {
                  columnOptions = parts.slice(2).join('')
                } else {
                  columnOptions = parts.slice(1).join('')
                }
                let nullable = false
                let autoincrement = false
                let unique = false
                let defaultVal = ''
                let lengthVal = ''
                let note = ''
                let tableId = null
                const regex = /\[|\]/g
                const columnOptions2 = columnOptions.replace(regex, '')
                const options = columnOptions2
                  .replace('/[|]/g', '')
                  .split(',')
                  .map((opt) => opt.trim())

                let foreign = false
                let check = options.find((op) => {
                  const [key, value] = op.split(':').map((part) => part.trim())
                  if (key == 'ref') foreign = true
                })

                options.map((op) => {
                  const [key, value] = op.split(':').map((part) => part.trim())

                  if (key == 'ref') {
                    let tableName = value.match(/^>(\w+)\./)[1]
                    let foreignTable = tables.find(
                      (el) => el.label === tableName
                    )
                    if(foreignTable){
                      tableId = foreignTable.id
                    }
                  }
                  if (key == 'default') {
                    defaultVal = value.replace(/^'|'$/g, '')
                  }
                  if (key == 'lengthVal') {
                    lengthVal = value.replace(/^'|'$/g, '')
                  }
                  if (key == 'note') {
                    let nt = value.replace(/^'|'$/g, '')

                    if (nt) note = nt
                  }
                  if (key == 'null') {
                    nullable = true
                  }
                  if (key == 'increment') {
                    autoincrement = true
                  }
                  if (key == 'unique') {
                    unique = true
                  }
                })

                let d = {
                  name: columnName,
                  autoincrement: autoincrement,
                  type: columnType,
                  foreignKey: foreign,
                  primaryKey: false,
                  default: defaultVal,
                  nullable: nullable,
                  unique: unique,
                  note: note,
                  tableId: tableId,
                }

                table.data.push(d)
              }
            }
          }
        }
      })
      
      foreigntables.map((tab) => {
      
        const targetTableEntry = tables.find(
          (table) => table.label === tab.sourceTable
        )
        tables.find((table) => {
          if (table.label === tab.targetTable)
          
            table.data.find((col) => {
              if (col.name == tab.targetColumn) {
              
                col.foreignKey = true
                col.tableId = targetTableEntry.id
              }
            })
          // console.log(table,tables)
        })
      })

      loadingoverlay.value = true
      elem.value = []
      store.elements = []
      setTimeout(() => {
        store.elements = tables
        elem.value = tables

        loadingoverlay.value = false
        toast({
          title: 'Generated Successfully',
          description: 'Tables generated from code editor script',
          variant: 'success',
        })
        fitView({
          padding: 0.1,
          includeHiddenNodes: true,
          minZoom: 1,
          maxZoom: 1,
        })
        updatePoss()
      }, 500)
      nextTick(() => {
        fitView({
          padding: 0.1,
          includeHiddenNodes: true,
          minZoom: 1,
          maxZoom: 1,
        })
      })
    } catch (error) {
      console.log(error)
    }
    fitView()
  }
  return { editorToGUI }
}
