function escapeXml(input: string) {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export function createImageCard(title: string, lines: string[]) {
  const safeLines = lines.filter(Boolean).slice(0, 10);
  const textNodes = safeLines
    .map(
      (line, index) =>
        `<text x="28" y="${120 + index * 34}" font-size="22" font-family="Verdana, sans-serif" fill="#1f2a2e">${escapeXml(line)}</text>`,
    )
    .join("");

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="720" height="420" viewBox="0 0 720 420">
      <defs>
        <linearGradient id="wash" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#fffaf3" />
          <stop offset="100%" stop-color="#f3dfcb" />
        </linearGradient>
      </defs>
      <rect width="720" height="420" rx="32" fill="url(#wash)" />
      <rect x="18" y="18" width="684" height="384" rx="24" fill="white" stroke="#e8ddd1" stroke-width="4" />
      <text x="28" y="68" font-size="34" font-family="Verdana, sans-serif" font-weight="700" fill="#cd6f4d">${escapeXml(title)}</text>
      ${textNodes}
    </svg>
  `;

  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}
