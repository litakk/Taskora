export const resources = {
  en: {
    translation: {
      addTask: "Add task",
      delete: "Delete",
      status: "Status",
      search: "Search...",

      // TaskSearch
      taskSearch: {
        placeholder: "Search tasks...",
      },

      // AddTask
      addTaskModal: {
        title: "Create new task",
        ok: "Create",
        cancel: "Cancel",
        placeholder: {
          title: "Task title",
          description: "Description",
        },
      },

      // Task detail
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

      // Delete
      deleteTask: {
        title: "Delete task",
      },

      // Edit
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

      // TaskSearch
      taskSearch: {
        placeholder: "Поиск задач...",
      },

      // AddTask
      addTaskModal: {
        title: "Создать новую задачу",
        ok: "Создать",
        cancel: "Отмена",
        placeholder: {
          title: "Название задачи",
          description: "Описание",
        },
      },

      // Task detail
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

      // Delete
      deleteTask: {
        title: "Удалить задачу",
      },

      // Edit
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