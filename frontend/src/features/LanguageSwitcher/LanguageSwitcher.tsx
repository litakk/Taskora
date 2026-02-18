import React from "react";
import { useTranslation } from "react-i18next";
import { changeLanguage } from "../../shared/config/i18n/i18n";

function LanguageSwitcher() {
  const { i18n } = useTranslation();

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const lang = e.target.value;
    changeLanguage(lang as "en" | "ru"); 
  };

  return (
    <select
      value={i18n.language}
      onChange={handleChange}
      className="
        h-8 sm:h-9 px-2.5 sm:px-3 text-xs sm:text-sm
        rounded-lg
        bg-slate-100 dark:bg-slate-800
        text-slate-700 dark:text-slate-300
        border border-slate-200/60 dark:border-slate-700/60
        hover:bg-slate-150 dark:hover:bg-slate-750
        hover:border-slate-300 dark:hover:border-slate-600
        focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500
        outline-none transition-all duration-200
        cursor-pointer
        shadow-[0_1px_2px_0_rgba(0,0,0,0.05)]
        dark:shadow-[0_1px_2px_0_rgba(0,0,0,0.2)]
      "
    >
      <option value="ru">RU</option>
      <option value="en">EN</option>
    </select>
  );
}

export default LanguageSwitcher;