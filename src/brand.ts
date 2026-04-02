function encodeSvg(svg: string) {
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

export const logoCardUri = encodeSvg(`
<svg xmlns="http://www.w3.org/2000/svg" width="500" height="500" viewBox="0 0 500 500">
  <rect width="500" height="500" fill="#faf8f4"/>
  <rect x="110" y="58" width="280" height="236" rx="26" fill="#435852"/>
  <ellipse cx="214" cy="190" rx="64" ry="48" fill="#c8dd8e"/>
  <ellipse cx="208" cy="152" rx="56" ry="46" fill="#b6d97a"/>
  <circle cx="193" cy="142" r="8" fill="#6f4434"/>
  <circle cx="228" cy="142" r="8" fill="#6f4434"/>
  <circle cx="193" cy="142" r="3" fill="#ffffff"/>
  <circle cx="228" cy="142" r="3" fill="#ffffff"/>
  <path d="M156 190 C133 168 134 132 154 117 C167 106 182 109 195 120" fill="none" stroke="#8bab57" stroke-width="18" stroke-linecap="round"/>
  <path d="M157 164 C143 142 142 122 152 108" fill="none" stroke="#8bab57" stroke-width="10" stroke-linecap="round"/>
  <path d="M257 138 C273 112 302 102 327 115 C345 124 355 147 351 172 C347 198 322 217 294 213" fill="#d7967f"/>
  <circle cx="286" cy="153" r="35" fill="#f1c1ab"/>
  <path d="M258 144 C272 120 306 115 323 136" fill="#8a5b4b"/>
  <circle cx="332" cy="165" r="10" fill="#f6bdb6"/>
  <circle cx="233" cy="209" r="52" fill="#efc27c"/>
  <circle cx="218" cy="203" r="11" fill="#5b392b"/>
  <circle cx="248" cy="203" r="11" fill="#5b392b"/>
  <ellipse cx="233" cy="223" rx="16" ry="12" fill="#fff4de"/>
  <circle cx="312" cy="219" r="38" fill="#f2e2d3"/>
  <circle cx="324" cy="207" r="14" fill="#f0b9ad"/>
  <circle cx="300" cy="207" r="14" fill="#f0b9ad"/>
  <path d="M285 239 C300 225 328 225 341 241" fill="none" stroke="#d79a3b" stroke-width="10" stroke-linecap="round"/>
  <path d="M292 211 C298 199 314 199 321 211" fill="none" stroke="#b88d67" stroke-width="6" stroke-linecap="round"/>
  <circle cx="333" cy="176" r="6" fill="#f4b0b4"/>
  <circle cx="349" cy="186" r="5" fill="#f4b0b4"/>
  <circle cx="254" cy="103" r="6" fill="#f4b0b4"/>
  <circle cx="269" cy="95" r="5" fill="#f4b0b4"/>
  <text x="250" y="375" text-anchor="middle" font-size="54" font-family="Georgia, serif" fill="#435852" letter-spacing="4">TROVE</text>
  <text x="250" y="420" text-anchor="middle" font-size="18" font-family="Arial, sans-serif" fill="#5f6d68">NEVER MISS A MEMORY</text>
  <text x="250" y="450" text-anchor="middle" font-size="18" font-family="Arial, sans-serif" fill="#5f6d68">EASY SHARING WITH SITTERS</text>
  <text x="250" y="480" text-anchor="middle" font-size="18" font-family="Arial, sans-serif" fill="#5f6d68">PERSONALIZED GIFT RECOS</text>
</svg>
`);

export const logoMarkUri = encodeSvg(`
<svg xmlns="http://www.w3.org/2000/svg" width="360" height="280" viewBox="0 0 360 280">
  <rect width="360" height="280" rx="30" fill="#435852"/>
  <ellipse cx="130" cy="138" rx="60" ry="46" fill="#c8dd8e"/>
  <ellipse cx="126" cy="104" rx="54" ry="42" fill="#b6d97a"/>
  <circle cx="112" cy="97" r="7" fill="#6f4434"/>
  <circle cx="145" cy="97" r="7" fill="#6f4434"/>
  <circle cx="112" cy="97" r="3" fill="#ffffff"/>
  <circle cx="145" cy="97" r="3" fill="#ffffff"/>
  <path d="M83 138 C63 121 63 89 81 74 C92 64 109 66 120 76" fill="none" stroke="#8bab57" stroke-width="16" stroke-linecap="round"/>
  <path d="M193 101 C208 72 239 65 262 80 C280 92 287 116 281 140 C274 164 248 178 220 172" fill="#d7967f"/>
  <circle cx="226" cy="113" r="34" fill="#f1c1ab"/>
  <path d="M198 102 C212 79 247 76 263 97" fill="#8a5b4b"/>
  <circle cx="150" cy="165" r="48" fill="#efc27c"/>
  <circle cx="136" cy="158" r="10" fill="#5b392b"/>
  <circle cx="164" cy="158" r="10" fill="#5b392b"/>
  <ellipse cx="150" cy="178" rx="15" ry="12" fill="#fff4de"/>
  <circle cx="233" cy="177" r="34" fill="#f2e2d3"/>
  <circle cx="245" cy="166" r="12" fill="#f0b9ad"/>
  <circle cx="223" cy="166" r="12" fill="#f0b9ad"/>
  <path d="M208 194 C220 182 246 182 257 196" fill="none" stroke="#d79a3b" stroke-width="9" stroke-linecap="round"/>
  <circle cx="260" cy="136" r="6" fill="#f4b0b4"/>
  <circle cx="272" cy="145" r="5" fill="#f4b0b4"/>
</svg>
`);
