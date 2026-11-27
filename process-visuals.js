function illustration(drawing) {
  return `<svg viewBox="0 0 320 128" fill="none" aria-hidden="true" focusable="false">
    <path d="M29 26h262M29 102h262M53 16v96m214-96v96" stroke="#D2CBBF" stroke-dasharray="3 5"/>
    <rect class="process-visual__panel" x="88" y="10" width="144" height="108" rx="26"/>
    <g stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">${drawing}</g>
  </svg>`;
}

export const processVisuals = [
  illustration(`
    <rect x="109" y="24" width="74" height="85" rx="7" fill="#FFFFFF"/>
    <rect x="128" y="17" width="36" height="15" rx="5" fill="#FFFFFF"/>
    <path d="M121 46h9v9h-9zM121 65h9v9h-9zM121 84h9v9h-9zm17-33h31m-31 19h27m-27 19h20"/>
    <path d="m122 50 3 3 8-8m-11 24 3 3 8-8" stroke="#B8532A"/>
    <circle cx="189" cy="75" r="22" fill="#FFFFFF" stroke-width="3"/>
    <path d="M201 67a14 14 0 0 0-19-4" stroke="#B8532A"/>
    <path d="m205 91 13 13" stroke-width="7"/>
    <path d="m207 93 11 11" stroke="#B8532A" stroke-width="3"/>
  `),
  illustration(`
    <path d="M82 67h123a26 26 0 0 1 26 26v14" stroke-width="22"/>
    <path d="M82 67h123a26 26 0 0 1 26 26v14" stroke="#B8532A" stroke-width="17"/>
    <path d="M90 64h115a29 29 0 0 1 29 29v10" stroke="#FDF2ED" stroke-opacity=".55" stroke-width="1.6"/>
    <path d="M79 53h11v28H79zM217 101h28v11h-28z" fill="#FFFFFF"/>
    <path d="M110 57v20m82-20v20"/>
    <path d="M132 53h28l11 14-11 14h-28l-11-14z" fill="#FDF2ED"/>
    <path d="M137 53V41h18v12m-9-12V28" fill="#FFFFFF"/>
    <path d="M130 28h32" stroke="#B8532A" stroke-width="7"/>
    <path d="M139 67h14m-7-7v14" stroke="#B8532A"/>
  `),
  illustration(`
    <path d="M154 111h-33a7 7 0 0 1-7-7V23a7 7 0 0 1 7-7h42l17 17v12" fill="#FFFFFF"/>
    <path d="M163 16v17h17m-51 12h32m-32 13h24m-24 13h16m-16 13h12"/>
    <path d="M182 40c11 7 20 9 31 12v19c0 20-13 34-31 41-18-7-31-21-31-41V52c11-3 20-5 31-12Z" fill="#FFFFFF" stroke-width="3"/>
    <path d="M182 49c8 5 15 7 23 9v13c0 15-9 26-23 32-14-6-23-17-23-32V58c8-2 15-4 23-9Z" fill="#FDF2ED" stroke="#B8532A" stroke-width="1.8"/>
    <path d="m171 75 7 7 15-16" stroke="#B8532A" stroke-width="4"/>
  `),
];
