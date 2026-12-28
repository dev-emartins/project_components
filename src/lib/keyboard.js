/** Setas, Home e End movem o foco; Enter e Espaço acionam o item. */
export function onListKeys(event, selector) {
  const items = [...event.currentTarget.querySelectorAll(selector)];
  const i = items.indexOf(document.activeElement);
  if ((event.key === "Enter" || event.key === " ") && i >= 0) {
    event.preventDefault();
    return items[i].click();
  }
  const next = { ArrowDown: i + 1, ArrowRight: i + 1, ArrowUp: i - 1, ArrowLeft: i - 1, Home: 0, End: -1 }[event.key];
  if (next === undefined || !items.length) return;
  event.preventDefault();
  items.at(next % items.length).focus();
}
