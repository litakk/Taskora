import AddTask from "../../features/AddTask/AddTask";
import LanguageSwitcher from "../../features/LanguageSwitcher/LanguageSwitcher";
import TaskSearch from "../../features/TaskSearch/TaskSearch";
import ThemeToggle from "../../features/ThemeToggle/ThemeToggle";

function Header() {
  return (
    <header
      className="
        h-12 sm:h-14 flex items-center 
        px-2 sm:px-4 md:px-5 lg:px-6
        bg-white/80 dark:bg-slate-900/80
        backdrop-blur-md
        border-b border-slate-200/60 dark:border-slate-800/60
        shadow-[0_1px_2px_0_rgba(0,0,0,0.05)]
        dark:shadow-[0_1px_2px_0_rgba(0,0,0,0.2)]
      "
    >
      {/* Logo */}
      <div className="pr-2 sm:pr-3 md:pr-4 lg:pr-6 flex-shrink-0">
        <div className="
          text-sm sm:text-base md:text-lg font-bold tracking-tight
          bg-gradient-to-r from-blue-600 to-blue-500 dark:from-blue-500 dark:to-blue-400
          bg-clip-text text-transparent
          cursor-pointer
          hover:from-blue-700 hover:to-blue-600
          dark:hover:from-blue-400 dark:hover:to-blue-300
          transition-all duration-200
        ">
          CLICK
        </div>
      </div>

      {/* Search */}
      <div className="flex-1 flex justify-center min-w-0 px-1 sm:px-2">
        <div className="w-full max-w-[180px] xs:max-w-[220px] sm:max-w-xs md:max-w-sm lg:max-w-md">
          <TaskSearch />
        </div>
      </div>

        <AddTask />
        
      {/* Right side */}
      <div className="flex items-center gap-1 sm:gap-1.5 md:gap-2 pl-2 sm:pl-3 md:pl-4 lg:pl-6 flex-shrink-0">
        <LanguageSwitcher />
        <ThemeToggle />
      </div>
    </header>
  );
}

export default Header;