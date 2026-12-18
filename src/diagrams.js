function svg(label, inner) {
  return `<svg class="diagram" viewBox="0 0 220 120" role="img" aria-label="${label}">
    <rect width="220" height="120" rx="18" fill="#f4efe6"/>
    ${inner}
  </svg>`;
}

const skin = `fill="#f2c7a4" stroke="#7a4b2c" stroke-width="2.2" stroke-linejoin="round"`;
const pad = `fill="#e7b48c" stroke="#7a4b2c" stroke-width="2"`;

function fingers(items) {
  return items
    .map(([x, y, h, w = 14]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${w / 2}" ${skin}/>`)
    .join("");
}

export function signDiagram(kind) {
  if (kind === "help") {
    return svg(
      "Open palm",
      `<ellipse cx="112" cy="82" rx="36" ry="26" ${skin}/>
       ${fingers([[86, 18, 52], [103, 10, 60], [120, 14, 56], [137, 24, 46, 13]])}
       <ellipse cx="74" cy="78" rx="16" ry="8" transform="rotate(-38 74 78)" ${skin}/>`,
    );
  }
  if (kind === "pain") {
    return svg(
      "Closed fist",
      `<ellipse cx="114" cy="76" rx="40" ry="28" ${skin}/>
       <circle cx="90" cy="54" r="11" ${pad}/>
       <circle cx="110" cy="48" r="12" ${pad}/>
       <circle cx="130" cy="50" r="11" ${pad}/>
       <circle cx="148" cy="58" r="10" ${pad}/>
       <ellipse cx="80" cy="78" rx="14" ry="8" transform="rotate(-24 80 78)" ${skin}/>`,
    );
  }
  if (kind === "water") {
    return svg(
      "Three fingers up",
      `<ellipse cx="112" cy="82" rx="36" ry="24" ${skin}/>
       ${fingers([[88, 18, 52], [105, 12, 58], [122, 18, 52]])}
       <circle cx="146" cy="70" r="9" ${pad}/>
       <ellipse cx="76" cy="80" rx="14" ry="8" transform="rotate(-28 76 80)" ${skin}/>`,
    );
  }
  if (kind === "medicine") {
    return svg(
      "Thumb and index pinch",
      `<ellipse cx="114" cy="80" rx="36" ry="26" ${skin}/>
       <circle cx="98" cy="52" r="13" ${skin}/>
       <circle cx="120" cy="50" r="12" ${skin}/>
       <circle cx="109" cy="46" r="5" fill="#7a4b2c"/>
       <circle cx="136" cy="68" r="8" ${pad}/>
       <circle cx="150" cy="76" r="8" ${pad}/>`,
    );
  }
  if (kind === "doctor") {
    return svg(
      "Two fingers together",
      `<ellipse cx="112" cy="82" rx="36" ry="24" ${skin}/>
       ${fingers([[98, 14, 56], [113, 12, 58]])}
       <circle cx="140" cy="70" r="9" ${pad}/>
       <circle cx="152" cy="78" r="8" ${pad}/>
       <ellipse cx="78" cy="80" rx="14" ry="8" transform="rotate(-28 78 80)" ${skin}/>`,
    );
  }
  if (kind === "wait") {
    return svg(
      "Two fingers apart",
      `<ellipse cx="112" cy="82" rx="36" ry="24" ${skin}/>
       ${fingers([[90, 16, 54], [120, 12, 58]])}
       <circle cx="148" cy="72" r="9" ${pad}/>
       <ellipse cx="76" cy="80" rx="14" ry="8" transform="rotate(-28 76 80)" ${skin}/>`,
    );
  }
  if (kind === "yes") {
    return svg(
      "Thumbs up",
      `<ellipse cx="114" cy="80" rx="36" ry="26" ${skin}/>
       <rect x="100" y="14" width="17" height="44" rx="8.5" ${skin}/>
       <circle cx="86" cy="70" r="9" ${pad}/>
       <circle cx="124" cy="68" r="9" ${pad}/>
       <circle cx="142" cy="74" r="8" ${pad}/>`,
    );
  }
  if (kind === "no") {
    return svg(
      "Thumbs down",
      `<ellipse cx="114" cy="50" rx="36" ry="26" ${skin}/>
       <rect x="100" y="62" width="17" height="44" rx="8.5" ${skin}/>
       <circle cx="86" cy="58" r="9" ${pad}/>
       <circle cx="124" cy="60" r="9" ${pad}/>
       <circle cx="142" cy="54" r="8" ${pad}/>`,
    );
  }
  if (kind === "thanks") {
    return svg(
      "Flat hand, thumb tucked",
      `<ellipse cx="112" cy="82" rx="36" ry="26" ${skin}/>
       ${fingers([[86, 18, 52], [103, 10, 60], [120, 14, 56], [137, 24, 46, 13]])}
       <ellipse cx="78" cy="84" rx="12" ry="7" ${pad}/>`,
    );
  }
  if (kind === "okay") {
    return svg(
      "OK circle",
      `<ellipse cx="116" cy="82" rx="34" ry="24" ${skin}/>
       <circle cx="92" cy="58" r="15" fill="#f4efe6" stroke="#7a4b2c" stroke-width="3"/>
       ${fingers([[114, 16, 50, 13], [130, 20, 46, 13], [146, 28, 40, 12]])}`,
    );
  }
  return svg(
    "Two open palms raised",
    `<ellipse cx="72" cy="80" rx="24" ry="18" ${skin}/>
     ${fingers([[54, 30, 34, 10], [66, 22, 42, 10], [78, 28, 36, 10], [90, 36, 28, 9]])}
     <ellipse cx="150" cy="80" rx="24" ry="18" ${skin}/>
     ${fingers([[132, 30, 34, 10], [144, 22, 42, 10], [156, 28, 36, 10], [168, 36, 28, 9]])}`,
  );
}
