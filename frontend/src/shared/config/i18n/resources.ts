export const resources = {
  en: {
    translation: {
      addTask: "Add task",
      delete: "Delete",
      status: "Status",
      search: "Search...",

      statusTodo: "Todo",
      statusInProgress: "In Progress",
      statusDone: "Done",

      // Поиск задач
      taskSearch: {
        placeholder: "Search tasks...",
      },

      // Добавление задачи
      addTaskModal: {
        title: "Create new task",
        ok: "Create",
        cancel: "Cancel",
        placeholder: {
          title: "Task title",
          description: "Description",
        },
      },

      // Детали задачи
      taskDetail: {
        title: "Task details",
        label: {
          title: "Title",
          description: "Description",
          status: "Status",
          created: "Created",
          author: "Author",
          additional: "Additional",
        },
      },

      // Удаление
      deleteTask: {
        title: "Delete task",
      },

      // Редактирование
      taskEdit: {
        buttonTitle: "Edit task",
        modal: {
          title: "Edit task",
          ok: "Save",
          cancel: "Cancel",
        },
        label: {
          status: "Status",
          title: "Title",
          description: "Description",
        },
      },
    },
  },
  ru: {
    translation: {
      addTask: "Добавить задачу",
      delete: "Удалить",
      status: "Статус",
      search: "Поиск...",

      statusTodo: "К выполнению",
      statusInProgress: "В процессе",
      statusDone: "Готово",

      // Поиск задач
      taskSearch: {
        placeholder: "Поиск задач...",
      },

      // Добавление задачи
      addTaskModal: {
        title: "Создать новую задачу",
        ok: "Создать",
        cancel: "Отмена",
        placeholder: {
          title: "Название задачи",
          description: "Описание",
        },
      },

      // Детали задачи
      taskDetail: {
        title: "Детали задачи",
        label: {
          title: "Название",
          description: "Описание",
          status: "Статус",
          created: "Создано",
          author: "Автор",
          additional: "Дополнительно",
        },
      },

      // Удаление
      deleteTask: {
        title: "Удалить задачу",
      },

      // Редактирование
      taskEdit: {
        buttonTitle: "Редактировать задачу",
        modal: {
          title: "Редактировать задачу",
          ok: "Сохранить",
          cancel: "Отмена",
        },
        label: {
          status: "Статус",
          title: "Название",
          description: "Описание",
        },
      },
    },
  },
} as const;

export type AppLanguage = keyof typeof resources;