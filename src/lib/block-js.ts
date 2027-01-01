/** Keeps JavaScript busy, like parsing a huge response. For demos only. */
export function blockJs(ms: number) {
  const end = Date.now() + ms;
  while (Date.now() < end);
}
