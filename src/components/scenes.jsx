/* Animated illustrations for the flip cards (auto-converted from the original SVGs). */

export const VisionScene = () => (
  <svg viewBox="0 0 240 130"><circle className="zp" cx="120" cy="65" r="46" fill="none" stroke="#1338C8" strokeWidth="3" /><circle className="zp" style={{animationDelay: "-1.2s"}} cx="120" cy="65" r="46" fill="none" stroke="#6D4BD8" strokeWidth="3" /><circle cx="120" cy="65" r="46" fill="none" stroke="#9db8ee" strokeWidth="2" /><circle cx="120" cy="65" r="30" fill="none" stroke="#9db8ee" strokeWidth="2" /><circle className="zb" cx="120" cy="65" r="13" fill="#FFD23F" /><g className="zg"><circle cx="120" cy="65" r="58" fill="none" /><circle cx="178" cy="65" r="6" fill="#1338C8" /><circle cx="62" cy="65" r="4" fill="#6D4BD8" /></g></svg>
);

export const MissionScene = () => (
  <svg viewBox="0 0 240 130"><path d="M18 118L100 36L150 86L182 56L230 118z" fill="#A9D8AF" /><path d="M100 36L128 62L100 72L84 56z" fill="#fff" opacity=".6" /><line x1="100" y1="36" x2="100" y2="8" stroke="#0B1E3A" strokeWidth="3" /><path className="zw" d="M100 8h28l-8 8 8 8h-28z" fill="#FF9933" /><circle className="zcl" cx="30" cy="112" r="6" fill="#1338C8" /></svg>
);

export const BillingScene = () => (
  <svg viewBox="0 0 240 130"><rect x="78" y="12" width="84" height="108" rx="8" fill="#fff" stroke="#9db8ee" strokeWidth="2" /><rect className="zl" x="90" y="32" width="60" height="7" rx="3" fill="#1338C8" /><rect className="zl" style={{animationDelay: ".3s"}} x="90" y="50" width="44" height="7" rx="3" fill="#9db8ee" /><rect className="zl" style={{animationDelay: ".6s"}} x="90" y="68" width="52" height="7" rx="3" fill="#9db8ee" /><g className="zb"><circle cx="190" cy="38" r="14" fill="#FFD23F" /><text x="190" y="44" fontSize="16" fontWeight="800" textAnchor="middle" fill="#0B1E3A">₹</text></g><g className="zpop"><circle cx="120" cy="98" r="11" fill="#15803D" /><path d="M114 98l4 4 8-9" stroke="#fff" strokeWidth="2.5" fill="none" strokeLinecap="round" /></g></svg>
);

export const StockScene = () => (
  <svg viewBox="0 0 240 130"><rect x="62" y="84" width="52" height="34" rx="5" fill="#B7CBF3" /><rect x="118" y="84" width="52" height="34" rx="5" fill="#9db8ee" /><g className="zb"><rect x="90" y="46" width="52" height="34" rx="5" fill="#1338C8" /></g><circle className="zp" cx="192" cy="40" r="12" fill="#FF9933" /><circle cx="192" cy="40" r="6" fill="#FF9933" /></svg>
);

const LV_H = [24, 34, 28, 46, 40, 58];
export const InsightsScene = () => (
  <svg viewBox="0 0 240 130">
    <rect x="22" y="8" width="196" height="116" rx="14" fill="#fff" stroke="#D5DEF5" strokeWidth="1.5" />
    <circle className="lv-ring" cx="38" cy="24" r="4" fill="#15803D" />
    <circle className="lv-dot" cx="38" cy="24" r="4" fill="#15803D" />
    <text x="47" y="27.5" fontSize="9" fontWeight="800" fill="#15803D" letterSpacing=".6">LIVE</text>
    <g className="lv-badge"><rect x="160" y="14" width="46" height="19" rx="9.5" fill="#DDF3E3" /><text x="183" y="27" fontSize="10" fontWeight="800" textAnchor="middle" fill="#15803D">+18%</text></g>
    <path d="M36 108H204" stroke="#E3E8F6" strokeWidth="1.5" />
    {LV_H.map((h, i) => (
      <rect key={i} className="lv-bar" style={{ '--i': i }} x={38 + i * 28} y={108 - h} width="18" height={h} rx="5" fill={i === 5 ? '#FFD23F' : i === 3 ? '#1338C8' : '#BCCBF0'} />
    ))}
    <polyline className="lv-line" pathLength="1" points="47 90 75 76 103 84 131 56 159 66 187 36" />
    <circle className="lv-end" r="5" fill="#fff" stroke="#FF9933" strokeWidth="3">
      <animateMotion dur="5s" repeatCount="indefinite" calcMode="linear" keyPoints="0;0;1;1" keyTimes="0;.12;.58;1" path="M47 90L75 76L103 84L131 56L159 66L187 36" />
    </circle>
  </svg>
);

export const PartyScene = () => (
  <svg viewBox="0 0 240 130"><g className="zg"><circle cx="120" cy="65" r="46" fill="none" stroke="#CDBEF2" strokeDasharray="4 5" /><circle cx="166" cy="65" r="11" fill="#6D4BD8" /><circle cx="74" cy="65" r="11" fill="#15803D" /></g><circle cx="120" cy="52" r="12" fill="#1338C8" /><path d="M96 90c0-16 12-22 24-22s24 6 24 22z" fill="#1338C8" /></svg>
);

export const SecureScene = () => (
  <svg viewBox="0 0 240 130"><circle className="zp" cx="120" cy="65" r="46" fill="none" stroke="#15803D" strokeWidth="3" /><path d="M120 20l38 14v28c0 24-16 38-38 46-22-8-38-22-38-46V34z" fill="#fff" stroke="#15803D" strokeWidth="3" /><path className="zpop" d="M102 64l12 12 24-26" stroke="#15803D" strokeWidth="6" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
);

export const ConnectScene = () => (
  <svg viewBox="0 0 240 130"><path className="zd" d="M50 96L120 34L190 96" stroke="#1338C8" strokeWidth="3" strokeDasharray="7 7" fill="none" /><circle cx="50" cy="96" r="13" fill="#FFD23F" /><circle cx="120" cy="34" r="13" fill="#1338C8" /><circle cx="190" cy="96" r="13" fill="#15803D" /><circle className="ztv" cx="50" cy="96" r="5" fill="#FF9933" /></svg>
);
