// ---------------------------------------------------------------------------
// The illustration: sky, a house linked to the cloud, linked to a phone
// ---------------------------------------------------------------------------
import { esc } from "./helpers.js";

// Every animation of the illustration lasts a divisor of 8 s, so a recording of 8 s loops. The scene is 122 × 80 (x 308 to
// 430) and stands on the strip at the right; the hill runs under the whole banner, the sky and the texts take the rest.
export const STARS = [[312, 26, 0.5], [318, 6, 0.6], [330, 40, 0.5], [382, 4, 0.6], [386, 34, 0.5], [420, 30, 0.6]];
// The state colour of the link: green (connected), amber (connecting), red (cut off), grey (signed out).
export const LINK_COLORS = { ok: "#2fa552", wait: "#f0a01e", down: "#e5484d", off: "#8f99a5" };
export const P_UP = "M331 45 Q325 36 332 28";
export const P_DOWN = "M384 25 Q402 28 403 43";
// The hill under the banner, stretched to its width.
export const hillSvg = (night) => `<svg class="hill" viewBox="0 0 430 18" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path d="M0 14Q200 0 430 10V18H0Z" fill="${night ? "#23503f" : "#a5d48a"}"/></svg>`;
// The house (left, on the ground) and its fir tree, the cloud with its padlock (top), the phone away (right), linked by
// the encrypted tunnel whose dots flow while connected (slower while connecting); cut off, the tunnel breaks and a red
// cross takes the padlock's place. The pill at the top right shows the latency.
export const sceneSvg = (link, night, pill) => {
  const k = (day, dark) => (night ? dark : day);
  const c = LINK_COLORS[link] ?? LINK_COLORS.off;
  const live = link === "ok" || link === "wait";
  const sky = night ? `<g class="stars">${STARS.map(([x, y, r], i) => `<circle class="${i % 2 ? "" : "tw"}" cx="${x}" cy="${y}" r="${r}"/>`).join("")}</g>` : "";
  const links = live
    ? [P_UP, P_DOWN]
        .map((d) => `<path class="tube" d="${d}" stroke="${c}"/><path class="dots ${link}" d="${d}" stroke="${c}"/><path class="dots core ${link}" d="${d}"/>`)
        .join("")
    : `<path class="cut" d="${P_UP}"/><path class="cut" d="${P_DOWN}"/>`;
  const dark = k("#3d4b5e", "#28344a");
  const lit = k("#bfe2f7", "#ffd86b");
  const lock =
    link === "down"
      ? '<g class="cross"><circle cx="357" cy="23" r="9" fill="#e5484d" stroke="#fff" stroke-width="1.5"/><path d="M353.6 19.6l6.8 6.8M360.4 19.6l-6.8 6.8" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/></g>'
      : `<rect x="349" y="20" width="16" height="12" rx="2.5" fill="${c}"/><path d="M352.5 20v-3a4.5 4.5 0 0 1 9 0v3" fill="none" stroke="${c}" stroke-width="2.3"/><circle cx="357" cy="26" r="1.5" fill="#fff"/>`;
  return `<svg class="scene" viewBox="308 0 122 80" preserveAspectRatio="xMaxYMax meet" aria-hidden="true" focusable="false">
    ${sky}
    <g class="house" transform="translate(310 80) scale(.66) translate(-222 -80)">
      <rect x="226" y="52" width="72" height="28" fill="${k("#f1f5f9", "#43526c")}"/><rect x="242" y="32" width="46" height="21" fill="${k("#c58d5a", "#7a5638")}"/>
      <path d="M242 37h46M242 42h46M242 47h46" stroke="${k("#a56f40", "#5c3f28")}" stroke-width=".7"/>
      <rect x="222" y="49" width="80" height="4" fill="${dark}"/><rect x="238" y="29" width="54" height="4" fill="${dark}"/>
      <rect x="248" y="37" width="32" height="12" fill="${lit}" stroke="${dark}" stroke-width="1.3"/><rect x="232" y="57" width="36" height="19" fill="${lit}" stroke="${dark}" stroke-width="1.3"/>
      <path d="M264 37v12M244 57v19M256 57v19" stroke="${dark}" stroke-width="1.2"/>
      <rect x="276" y="57" width="13" height="23" fill="${k("#2f8fd8", "#1f5f8f")}"/><circle cx="286" cy="69" r="1" fill="#fff"/>
      <rect x="248" y="22" width="12" height="7" rx="1.5" fill="#24303d"/><circle class="${live ? "blink" : ""}" cx="254" cy="25.5" r="1.8" fill="${c}"/>
    </g>
    <g transform="translate(379 80) scale(.5)"><rect x="-1.5" y="-6" width="3" height="6" fill="${k("#7a5236", "#4a3020")}"/><path d="M0 -40L9 -24H5L12 -14H7L14 -4H-14L-7 -14H-12L-5 -24H-9Z" fill="${k("#4f9d62", "#2a5a48")}"/><path d="M0 -40L9 -24H5L12 -14H7L14 -4H0Z" fill="${k("#357a4b", "#1f4637")}"/></g>
    ${links}
    <g class="hub">
      <g transform="translate(354 28) scale(1.15)"><g fill="${k("#fff", "#566b8e")}"><circle cx="-17" cy="0" r="7.5"/><circle cx="-8" cy="-7" r="9.5"/><circle cx="5" cy="-10" r="12"/><circle cx="17" cy="-3" r="9"/><circle cx="25" cy="2" r="5.6"/><rect x="-25" y="-2" width="56" height="9.6" rx="4.8"/></g>
        <path d="M-23 4.5q3 3.1 7 3.1h42q3 0 4.6 -3" fill="none" stroke="${k("#b7cfe6", "#2c3c5b")}" stroke-width="1.6" stroke-linecap="round"/><path d="M-15 -6a9 9 0 0 1 9 -7M11 5a8 8 0 0 1 9 -6" fill="none" stroke="${k("#b7cfe6", "#7d92b5")}" stroke-width="1.4" stroke-linecap="round" opacity=".8"/></g>
      ${lock}
    </g>
    <g class="phone"><rect x="393" y="44" width="19" height="34" rx="3.5" fill="#1c2633"/><rect x="395" y="47" width="15" height="26" rx="1.5" fill="${live ? "#dff1ff" : "#4a5563"}"/><path d="M402.5 52l-5.5 5v8h11v-8Z" fill="${live ? "#1c7ed6" : "#8b98a8"}"/></g>
    ${
      pill
        ? `<g class="pill"><rect x="391" y="6" width="37" height="14" rx="7" fill="${k("#fff", "#1f2c40")}" stroke="${c}" stroke-width="1.3"/>
      <text x="409.5" y="16" text-anchor="middle" font-size="8.2" font-weight="700" font-family="sans-serif" fill="${k(`color-mix(in srgb, ${c} 75%, #000)`, `color-mix(in srgb, ${c} 60%, #fff)`)}">${esc(pill)}</text></g>`
        : ""
    }
  </svg>`;
};
