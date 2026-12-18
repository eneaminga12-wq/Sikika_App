export function signDiagram(kind) {
  if (kind === "help") {
    return `
      <svg class="diagram" viewBox="0 0 220 120" role="img" aria-label="Open palm facing the camera">
        <ellipse cx="110" cy="78" rx="34" ry="28" fill="#f0c7a0" stroke="#8a5a32" stroke-width="2"/>
        <rect x="84" y="18" width="13" height="52" rx="6.5" fill="#f0c7a0" stroke="#8a5a32" stroke-width="2"/>
        <rect x="100" y="10" width="13" height="60" rx="6.5" fill="#f0c7a0" stroke="#8a5a32" stroke-width="2"/>
        <rect x="116" y="14" width="13" height="56" rx="6.5" fill="#f0c7a0" stroke="#8a5a32" stroke-width="2"/>
        <rect x="132" y="24" width="12" height="46" rx="6" fill="#f0c7a0" stroke="#8a5a32" stroke-width="2"/>
        <ellipse cx="72" cy="78" rx="16" ry="8" transform="rotate(-40 72 78)" fill="#f0c7a0" stroke="#8a5a32" stroke-width="2"/>
      </svg>`;
  }
  if (kind === "pain") {
    return `
      <svg class="diagram" viewBox="0 0 220 120" role="img" aria-label="Closed fist facing the camera">
        <ellipse cx="112" cy="74" rx="40" ry="30" fill="#f0c7a0" stroke="#8a5a32" stroke-width="2"/>
        <circle cx="88" cy="52" r="11" fill="#e8b48a" stroke="#8a5a32" stroke-width="2"/>
        <circle cx="108" cy="46" r="12" fill="#e8b48a" stroke="#8a5a32" stroke-width="2"/>
        <circle cx="128" cy="48" r="11" fill="#e8b48a" stroke="#8a5a32" stroke-width="2"/>
        <circle cx="146" cy="56" r="10" fill="#e8b48a" stroke="#8a5a32" stroke-width="2"/>
        <ellipse cx="78" cy="78" rx="14" ry="8" transform="rotate(-25 78 78)" fill="#f0c7a0" stroke="#8a5a32" stroke-width="2"/>
      </svg>`;
  }
  return `
    <svg class="diagram" viewBox="0 0 220 120" role="img" aria-label="Index finger pointing up">
      <ellipse cx="112" cy="78" rx="34" ry="26" fill="#f0c7a0" stroke="#8a5a32" stroke-width="2"/>
      <rect x="104" y="8" width="14" height="58" rx="7" fill="#f0c7a0" stroke="#8a5a32" stroke-width="2"/>
      <circle cx="90" cy="62" r="9" fill="#e8b48a" stroke="#8a5a32" stroke-width="2"/>
      <circle cx="124" cy="64" r="9" fill="#e8b48a" stroke="#8a5a32" stroke-width="2"/>
      <circle cx="140" cy="70" r="8" fill="#e8b48a" stroke="#8a5a32" stroke-width="2"/>
      <ellipse cx="76" cy="80" rx="14" ry="8" transform="rotate(-28 76 80)" fill="#f0c7a0" stroke="#8a5a32" stroke-width="2"/>
    </svg>`;
}
