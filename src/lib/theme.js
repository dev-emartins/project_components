export function getThemeCookie() {
  if (typeof document === "undefined") return "light";
  const match = document.cookie.match(new RegExp('(^| )theme=([^;]+)'));
  return match ? match[2] : "light";
}

export function setThemeCookie(theme) {
  if (typeof document === "undefined") return;
  // Salva o cookie por 1 ano (31536000 segundos)
  document.cookie = `theme=${theme};path=/;max-age=31536000;SameSite=Lax`;
}