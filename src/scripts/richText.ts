const ENTITIES: Record<string, string> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;'
}

export const escHtml = (s: string) =>
  String(s).replace(/[&<>"']/g, (c) => ENTITIES[c])

// The only barrier between model output and innerHTML: escape everything
// first, then add back the few tags the mini-markdown allows.
export const renderMd = (s: string) =>
  escHtml(s)
    .replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>')
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .split(/\n\n+/)
    .map((p) => `<p>${p.replace(/\n/g, '<br/>')}</p>`)
    .join('')
