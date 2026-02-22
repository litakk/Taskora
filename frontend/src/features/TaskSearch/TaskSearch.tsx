import { AutoComplete } from 'antd';
import { FiSearch } from 'react-icons/fi';
import { useTaskStore } from '../../entities/task/model/taskStore';
import { useTranslation } from 'react-i18next';

const statusKeys: Record<string, string> = { Todo: 'statusTodo', 'In Progress': 'statusInProgress', Done: 'statusDone' };

function TaskSearch() {
  const { t } = useTranslation();

  const tasks = useTaskStore((s) => s.tasks);
  const searchQuery = useTaskStore((s) => s.searchQuery);
  const setSearchQuery = useTaskStore((s) => s.setSearchQuery);
  const openTaskDetail = useTaskStore((s) => s.openTaskDetail);

  const filtered = tasks.filter((task) =>
    task.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const options = filtered.map((task) => ({
    value: task.id,
    label: (
      <div className="flex items-center justify-between gap-2 py-0.5">
        <span className="text-xs sm:text-sm font-medium truncate text-slate-800 dark:text-zinc-200 min-w-0">{task.title}</span>
        <span className="text-xs sm:text-sm text-slate-400 dark:text-zinc-500 shrink-0">{t(statusKeys[task.status])}</span>
      </div>
    ),
  }));

  return (
    <AutoComplete
      className="w-full"
      options={searchQuery ? options : []}
      value={searchQuery}
      onSelect={(id) => { openTaskDetail(id); setSearchQuery(""); }}
      onChange={(value) => setSearchQuery(value)}
      placeholder={t('taskSearch.placeholder')}
      allowClear
      prefix={<FiSearch className="text-slate-400 dark:text-zinc-500" />}
    />
  );
}

export default TaskSearch;