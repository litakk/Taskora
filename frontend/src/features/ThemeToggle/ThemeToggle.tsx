function ThemeToggle() {
  return (
    <button className="
      h-8 sm:h-9 w-8 sm:w-9
      rounded-lg
      bg-slate-100 dark:bg-slate-800
      text-slate-600 dark:text-slate-400
      border border-slate-200/60 dark:border-slate-700/60
      hover:bg-slate-150 dark:hover:bg-slate-750
      hover:border-slate-300 dark:hover:border-slate-600
      hover:text-slate-700 dark:hover:text-slate-300
      active:scale-95
      transition-all duration-200
      flex items-center justify-center
      shadow-[0_1px_2px_0_rgba(0,0,0,0.05)]
      dark:shadow-[0_1px_2px_0_rgba(0,0,0,0.2)]
    ">
      <span className="text-base sm:text-lg">🌞</span>
    </button>
  );
}

export default ThemeToggle;