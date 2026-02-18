import { useTranslation } from 'react-i18next';

function TaskSearch() {
  const { t } = useTranslation();

  return (
    <input
      type="text"
      placeholder={t('taskSearch.placeholder')}
      className="
        w-full h-8 sm:h-9 px-3 sm:px-4 text-xs sm:text-sm
        rounded-lg
        bg-slate-100 dark:bg-slate-800
        placeholder-slate-400 dark:placeholder-slate-500
        text-slate-900 dark:text-slate-100
        border border-slate-200/60 dark:border-slate-700/60
        hover:border-slate-300 dark:hover:border-slate-600
        focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500
        outline-none transition-all duration-200
        shadow-[0_1px_2px_0_rgba(0,0,0,0.05)]
        dark:shadow-[0_1px_2px_0_rgba(0,0,0,0.2)]
      "
    />
  );
}

export default TaskSearch;