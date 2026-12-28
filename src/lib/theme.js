export function getThemeCookie() {
  if (typeof document === "undefined") return "light";
  const saved = document.cookie.match(/(?:^| )theme=([^;]+)/)?.[1];
  return saved ?? (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
}

export function setThemeCookie(theme) {
  if (typeof document === "undefined") return;
  document.cookie = `theme=${theme};path=/;max-age=31536000;SameSite=Lax`;
}
