function svg(label, inner) {
  return `<svg class="diagram" viewBox="0 0 220 120" role="img" aria-label="${label}">${inner}</svg>`;
}

const skin = `fill="#f0c7a0" stroke="#8a5a32" stroke-width="2"`;
const pad = `fill="#e8b48a" stroke="#8a5a32" stroke-width="2"`;

export function signDiagram(kind) {
  if (kind === "help") {
    return svg(
      "Open palm",
      `<ellipse cx="110" cy="78" rx="34" ry="28" ${skin}/>
       <rect x="84" y="18" width="13" height="52" rx="6.5" ${skin}/>
       <rect x="100" y="10" width="13" height="60" rx="6.5" ${skin}/>
       <rect x="116" y="14" width="13" height="56" rx="6.5" ${skin}/>
       <rect x="132" y="24" width="12" height="46" rx="6" ${skin}/>
       <ellipse cx="72" cy="78" rx="16" ry="8" transform="rotate(-40 72 78)" ${skin}/>`,
    );
  }
  if (kind === "pain") {
    return svg(
      "Closed fist",
      `<ellipse cx="112" cy="74" rx="40" ry="30" ${skin}/>
       <circle cx="88" cy="52" r="11" ${pad}/>
       <circle cx="108" cy="46" r="12" ${pad}/>
       <circle cx="128" cy="48" r="11" ${pad}/>
       <circle cx="146" cy="56" r="10" ${pad}/>
       <ellipse cx="78" cy="78" rx="14" ry="8" transform="rotate(-25 78 78)" ${skin}/>`,
    );
  }
  if (kind === "water") {
    return svg(
      "Three fingers up",
      `<ellipse cx="110" cy="80" rx="34" ry="26" ${skin}/>
       <rect x="86" y="18" width="13" height="52" rx="6.5" ${skin}/>
       <rect x="103" y="12" width="13" height="58" rx="6.5" ${skin}/>
       <rect x="120" y="18" width="13" height="52" rx="6.5" ${skin}/>
       <circle cx="142" cy="68" r="9" ${pad}/>
       <ellipse cx="74" cy="80" rx="14" ry="8" transform="rotate(-30 74 80)" ${skin}/>`,
    );
  }
  if (kind === "medicine") {
    return svg(
      "Thumb and index pinch",
      `<ellipse cx="112" cy="78" rx="36" ry="28" ${skin}/>
       <circle cx="96" cy="52" r="12" ${skin}/>
       <circle cx="118" cy="50" r="11" ${skin}/>
       <circle cx="108" cy="46" r="5" fill="#8a5a32"/>
       <circle cx="132" cy="68" r="8" ${pad}/>
       <circle cx="146" cy="76" r="8" ${pad}/>`,
    );
  }
  if (kind === "doctor") {
    return svg(
      "Two fingers together",
      `<ellipse cx="110" cy="80" rx="34" ry="26" ${skin}/>
       <rect x="96" y="14" width="13" height="56" rx="6.5" ${skin}/>
       <rect x="110" y="12" width="13" height="58" rx="6.5" ${skin}/>
       <circle cx="136" cy="68" r="9" ${pad}/>
       <circle cx="148" cy="76" r="8" ${pad}/>
       <ellipse cx="76" cy="80" rx="14" ry="8" transform="rotate(-28 76 80)" ${skin}/>`,
    );
  }
  if (kind === "wait") {
    return svg(
      "Two fingers apart",
      `<ellipse cx="110" cy="80" rx="34" ry="26" ${skin}/>
       <rect x="90" y="16" width="13" height="54" rx="6.5" ${skin}/>
       <rect x="116" y="12" width="13" height="58" rx="6.5" ${skin}/>
       <circle cx="142" cy="70" r="9" ${pad}/>
       <ellipse cx="74" cy="80" rx="14" ry="8" transform="rotate(-28 74 80)" ${skin}/>`,
    );
  }
  if (kind === "yes") {
    return svg(
      "Thumbs up",
      `<ellipse cx="112" cy="78" rx="36" ry="28" ${skin}/>
       <rect x="98" y="16" width="16" height="42" rx="8" ${skin}/>
       <circle cx="86" cy="70" r="9" ${pad}/>
       <circle cx="122" cy="68" r="9" ${pad}/>
       <circle cx="140" cy="74" r="8" ${pad}/>`,
    );
  }
  if (kind === "no") {
    return svg(
      "Thumbs down",
      `<ellipse cx="112" cy="52" rx="36" ry="28" ${skin}/>
       <rect x="98" y="62" width="16" height="42" rx="8" ${skin}/>
       <circle cx="86" cy="58" r="9" ${pad}/>
       <circle cx="122" cy="60" r="9" ${pad}/>
       <circle cx="140" cy="54" r="8" ${pad}/>`,
    );
  }
  if (kind === "thanks") {
    return svg(
      "Flat hand, thumb tucked",
      `<ellipse cx="110" cy="78" rx="34" ry="28" ${skin}/>
       <rect x="84" y="18" width="13" height="52" rx="6.5" ${skin}/>
       <rect x="100" y="10" width="13" height="60" rx="6.5" ${skin}/>
       <rect x="116" y="14" width="13" height="56" rx="6.5" ${skin}/>
       <rect x="132" y="24" width="12" height="46" rx="6" ${skin}/>
       <ellipse cx="78" cy="82" rx="12" ry="7" ${pad}/>`,
    );
  }
  if (kind === "okay") {
    return svg(
      "OK circle",
      `<ellipse cx="112" cy="80" rx="34" ry="26" ${skin}/>
       <circle cx="92" cy="58" r="14" fill="none" stroke="#8a5a32" stroke-width="3"/>
       <rect x="112" y="16" width="12" height="50" rx="6" ${skin}/>
       <rect x="128" y="20" width="12" height="46" rx="6" ${skin}/>
       <rect x="144" y="28" width="11" height="40" rx="5.5" ${skin}/>`,
    );
  }
  return svg(
    "Two open palms raised",
    `<ellipse cx="70" cy="78" rx="24" ry="20" ${skin}/>
     <rect x="52" y="28" width="9" height="36" rx="4.5" ${skin}/>
     <rect x="63" y="22" width="9" height="42" rx="4.5" ${skin}/>
     <rect x="74" y="26" width="9" height="38" rx="4.5" ${skin}/>
     <rect x="85" y="34" width="8" height="30" rx="4" ${skin}/>
     <ellipse cx="150" cy="78" rx="24" ry="20" ${skin}/>
     <rect x="132" y="28" width="9" height="36" rx="4.5" ${skin}/>
     <rect x="143" y="22" width="9" height="42" rx="4.5" ${skin}/>
     <rect x="154" y="26" width="9" height="38" rx="4.5" ${skin}/>
     <rect x="165" y="34" width="8" height="30" rx="4" ${skin}/>`,
  );
}
