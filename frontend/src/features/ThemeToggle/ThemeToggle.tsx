import { useState } from "react";
import { SunOutlined, MoonOutlined } from "@ant-design/icons";

export default function ThemeToggle() {
  const [theme, setTheme] = useState(
    localStorage.theme || "light"
  );

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    localStorage.theme = newTheme;
    document.documentElement.classList.toggle("dark", newTheme === "dark");
    setTheme(newTheme);
  };

  return (
    <button onClick={toggleTheme}>
      {theme === "light" ? <MoonOutlined /> : <SunOutlined />}
    </button>
  );
}