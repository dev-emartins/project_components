import * as React from "react";
import { Moon, Sun } from "lucide-react";
import { Button } from "./button";
import { getThemeCookie, setThemeCookie } from "@/lib/theme";

const ThemeToggle = ({ className, ...props }) => {
  const [theme, setTheme] = React.useState("light");
  const [mounted, setMounted] = React.useState(false);

  // Executa apenas no cliente após o primeiro render
  React.useEffect(() => {
    setMounted(true);
    const savedTheme = getThemeCookie();
    setTheme(savedTheme);
    document.documentElement.setAttribute("data-theme", savedTheme);
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === "light" ? "dark" : "light";
    setTheme(nextTheme);
    setThemeCookie(nextTheme);
    document.documentElement.setAttribute("data-theme", nextTheme);
  };

  // Evita mismatch de renderização no SSR
  if (!mounted) {
    return (
      <Button variant="ghost" size="icon" className={className} disabled>
        <Sun className="h-4.5 w-4.5" />
      </Button>
    );
  }

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={toggleTheme}
      className={className}
      aria-label="Alternar tema"
      {...props}
    >
      {theme === "light" ? (
        <Sun className="h-4.5 w-4.5 transition-all" />
      ) : (
        <Moon className="h-4.5 w-4.5 transition-all" />
      )}
    </Button>
  );
};

ThemeToggle.displayName = "ThemeToggle";

export { ThemeToggle };