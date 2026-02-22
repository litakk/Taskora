# Taskora

## Запуск проекта

```bash
cd frontend
npm install
npm run server
```

В отдельном терминале:

```bash
cd frontend
npm run dev
```

- Frontend: http://localhost:5173
- API (json-server): http://localhost:3001

## Архитектура (FSD)

Проект построен по методологии Feature-Sliced Design:

| Слой | Путь | Назначение |
|------|------|------------|
| **app** | `src/app/` | Инициализация приложения, глобальные стили, провайдеры |
| **widgets** | `src/widgets/` | Композитные блоки: Header, TaskTable, TaskTableLine, TaskDetailModal |
| **features** | `src/features/` | Пользовательские сценарии: AddTask, DeleteTask, TaskSearch, TaskView, LanguageSwitcher, ThemeToggle |
| **entities** | `src/entities/task/` | Сущность Task: API, store, TaskEditModal |
| **shared** | `src/shared/` | Общие ресурсы: i18n, конфигурация |

## Реализованные фичи

- CRUD задач (создание, редактирование, удаление)
- Kanban-доска с колонками Todo, In Progress, Done
- Drag & Drop задач между колонками (нативный API)
- Список задач (List view) с badges статусов
- Поиск задач
- Модальные окна: детали задачи, добавление, редактирование
- Переключатель темы (светлая/тёмная)
- Переключение языка (RU / EN)
- Адаптивная вёрстка
