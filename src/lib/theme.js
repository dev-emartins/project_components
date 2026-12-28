export function getThemeCookie() {
  if (typeof document === "undefined") return "system";
  const saved = document.cookie.match(/(?:^| )theme=([^;]+)/)?.[1];
  return ["light", "dark", "system"].includes(saved) ? saved : "system";
}

export function setThemeCookie(theme) {
  if (typeof document === "undefined") return;
  document.cookie = `theme=${theme};path=/;max-age=31536000;SameSite=Lax`;
}
