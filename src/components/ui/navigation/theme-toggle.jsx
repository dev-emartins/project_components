import * as React from "react";
import { Moon, Sun } from "lucide-react";
import { Button } from "../forms/button";
import { getThemeCookie, setThemeCookie } from "@/lib/theme";

const ThemeToggle = (props) => {
  const [theme, setTheme] = React.useState(getThemeCookie);
  React.useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);
  const toggle = () => {
    const next = theme === "light" ? "dark" : "light";
    setThemeCookie(next);
    setTheme(next);
  };
  return (
    <Button variant="ghost" size="icon" onClick={toggle} aria-label="Alternar tema" {...props}>
      {theme === "light" ? <Moon className="size-5" /> : <Sun className="size-5" />}
    </Button>
  );
};

export { ThemeToggle };
