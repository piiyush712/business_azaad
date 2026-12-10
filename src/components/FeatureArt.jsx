/* Product-UI illustrations for the Key Features cards (viewBox 460 x 260, bleeding off the bottom edge).
   They are plain SVG so they stay sharp, load instantly and use the AZAAD palette.
   To use a real photo or screenshot instead, add `img: '/assets/your-file.jpg'` to a feature in data.js
   (FeatureCard in Features.jsx will show it in place of the drawing). */

const INK = '#0B1E3A';
const MUTE = '#6B7390';
const BLUE = '#1338C8';
const BLUE_L = '#EEF3FF';
const GRN = '#15803D';
const YEL = '#FFD23F';
const SFR = '#FF9933';
const PUR = '#6D4BD8';

/* white app window with a title bar */
function Win({ title, children, x = 24, y = 40, w = 412 }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height="260" rx="18" fill="#fff" stroke="#DCE4F7" />
      <path d={`M${x} ${y + 34}V${y + 18}a18 18 0 0118-18h${w - 36}a18 18 0 0118 18v16z`} fill="#F3F6FF" />
      <circle cx={x + 20} cy={y + 17} r="4" fill={SFR} />
      <circle cx={x + 34} cy={y + 17} r="4" fill={YEL} />
      <circle cx={x + 48} cy={y + 17} r="4" fill={GRN} />
      <text x={x + w / 2} y={y + 21} textAnchor="middle" fontSize="10.5" fontWeight="700" fill={MUTE}>{title}</text>
      {children}
    </g>
  );
}

function Chip({ x, y, w, text, fill = INK, color = '#fff', cls = 'fa-float', delay = 0 }) {
  const X = Number(x), Y = Number(y), W = Number(w);
  return (
    <g className={cls} style={{ animationDelay: delay + 's' }}>
      <rect x={X} y={Y} width={W} height="32" rx="16" fill={fill} />
      <text x={X + W / 2} y={Y + 20.5} textAnchor="middle" fontSize="11.5" fontWeight="800" fill={color}>{text}</text>
    </g>
  );
}

const Billing = () => (
  <>
    <Win title="AZAAD · Billing">
      <text x="48" y="100" fontSize="16" fontWeight="800" fill={INK}>Invoice #1042</text>
      <text x="48" y="116" fontSize="10" fill={MUTE}>Rahul Traders · GST invoice</text>
      <rect x="342" y="84" width="74" height="26" rx="13" fill="#DDF2DF" />
      <text x="379" y="101.5" textAnchor="middle" fontSize="12" fontWeight="800" fill={GRN}>Paid ✓</text>
      <rect x="48" y="124" width="368" height="22" rx="7" fill={BLUE_L} />
      <text x="60" y="139" fontSize="10" fontWeight="700" fill={BLUE}>Item</text>
      <text x="270" y="139" fontSize="10" fontWeight="700" fill={BLUE}>Qty</text>
      <text x="400" y="139" textAnchor="end" fontSize="10" fontWeight="700" fill={BLUE}>Amount</text>
      {[['Basmati rice 25 kg', '2', '₹4,200'], ['Cooking oil 15 L', '3', '₹6,150'], ['Sugar 50 kg', '1', '₹2,100']].map((r, i) => (
        <g key={r[0]}>
          <text x="60" y={164 + i * 20} fontSize="11" fill={INK}>{r[0]}</text>
          <text x="274" y={164 + i * 20} fontSize="11" fill={INK}>{r[1]}</text>
          <text x="400" y={164 + i * 20} textAnchor="end" fontSize="11" fontWeight="600" fill={INK}>{r[2]}</text>
        </g>
      ))}
      <path d="M48 214H416" stroke="#E3E8F2" />
      <text x="48" y="240" fontSize="12" fill={MUTE}>Total incl. GST</text>
      <text x="416" y="242" textAnchor="end" fontSize="22" fontWeight="800" fill={BLUE}>₹12,450</text>
    </Win>
    <Chip x="286" y="14" w="150" text="Sent on WhatsApp ✓" fill={GRN} />
  </>
);

const Inventory = () => (
  <>
    <Win title="AZAAD · Live stock">
      <text x="48" y="100" fontSize="15" fontWeight="800" fill={INK}>Godown overview</text>
      <text x="48" y="116" fontSize="10" fill={MUTE}>842 items across 3 godowns</text>
      {[['Rice', 82, BLUE, '410'], ['Oil', 56, PUR, '212'], ['Sugar', 24, SFR, '14']].map((r, i) => (
        <g key={r[0]}>
          <text x="48" y={148 + i * 40} fontSize="11" fontWeight="700" fill={INK}>{r[0]}</text>
          <rect x="48" y={156 + i * 40} width="250" height="12" rx="6" fill="#E8EDFF" />
          <rect className="fa-grow" style={{ animationDelay: i * 0.15 + 's' }} x="48" y={156 + i * 40} width={250 * r[1] / 100} height="12" rx="6" fill={r[2]} />
          <text x="310" y={167 + i * 40} fontSize="11" fontWeight="800" fill={r[2]}>{r[3]}</text>
        </g>
      ))}
      <rect x="352" y="132" width="64" height="38" rx="6" fill="#FFE9A6" />
      <rect x="352" y="170" width="64" height="38" rx="6" fill="#FFD23F" />
      <rect x="366" y="94" width="50" height="38" rx="6" fill="#C9D6FF" />
      <path d="M352 150h64M352 190h64M366 112h50" stroke="rgba(11,30,58,.18)" strokeWidth="2" />
    </Win>
    <Chip x="270" y="14" w="166" text="Low stock: Sugar 14 left" fill={SFR} color={INK} />
  </>
);

const Sales = () => (
  <>
    <Win title="AZAAD · Sales">
      {[['Sales', '₹4.8L', BLUE], ['Orders', '312', PUR], ['Target', '92%', GRN]].map((k, i) => (
        <g key={k[0]}>
          <rect x={48 + i * 124} y="88" width="112" height="50" rx="12" fill={BLUE_L} />
          <text x={58 + i * 124} y="106" fontSize="10" fill={MUTE}>{k[0]}</text>
          <text x={58 + i * 124} y="128" fontSize="18" fontWeight="800" fill={k[2]}>{k[1]}</text>
        </g>
      ))}
      <defs>
        <linearGradient id="fa-s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={BLUE} stopOpacity=".3" /><stop offset="1" stopColor={BLUE} stopOpacity="0" /></linearGradient>
      </defs>
      <path d="M48 250C90 240 110 205 150 212S210 176 250 190 320 220 350 168 400 152 416 148V270H48Z" fill="url(#fa-s)" />
      <path className="fa-draw" pathLength="1" d="M48 250C90 240 110 205 150 212S210 176 250 190 320 220 350 168 400 152 416 148" fill="none" stroke={BLUE} strokeWidth="3.5" strokeLinecap="round" />
      <circle cx="350" cy="168" r="6" fill="#fff" stroke={BLUE} strokeWidth="3" />
    </Win>
    <Chip x="300" y="14" w="136" text="Sat best: ₹92K" fill={BLUE} />
  </>
);

const Purchases = () => (
  <>
    <Win title="AZAAD · Purchases">
      <text x="48" y="104" fontSize="15" fontWeight="800" fill={INK}>Purchase orders</text>
      {[['PO #208', 'Sharma Traders', 'Received', '#DDF2DF', GRN], ['PO #209', 'Mehta Foods', 'In transit', '#FFF0C2', '#9A6B00'], ['PO #210', 'Patel Agro', 'Bill entered', '#E8EDFF', BLUE]].map((r, i) => (
        <g key={r[0]}>
          <rect x="48" y={118 + i * 44} width="368" height="36" rx="11" fill="#F7F9FF" stroke="#E3E8F6" />
          <rect x="58" y={126 + i * 44} width="20" height="20" rx="6" fill={BLUE} opacity=".12" />
          <path d={`M63 ${136 + i * 44}l4 4 6-8`} fill="none" stroke={BLUE} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <text x="88" y={133 + i * 44} fontSize="11.5" fontWeight="800" fill={INK}>{r[0]}</text>
          <text x="88" y={146 + i * 44} fontSize="9.5" fill={MUTE}>{r[1]}</text>
          <rect x="324" y={127 + i * 44} width="80" height="18" rx="9" fill={r[3]} />
          <text x="364" y={139.5 + i * 44} textAnchor="middle" fontSize="9.5" fontWeight="800" fill={r[4]}>{r[2]}</text>
        </g>
      ))}
    </Win>
    <Chip x="272" y="14" w="164" text="Supplier return booked" fill={PUR} />
  </>
);

const Crm = () => (
  <>
    <Win title="AZAAD · CRM pipeline">
      {[['New', 4, BLUE], ['Follow-up', 3, SFR], ['Won', 2, GRN]].map((c, i) => (
        <g key={c[0]}>
          <rect x={44 + i * 126} y="84" width="118" height="190" rx="12" fill="#F3F6FF" />
          <text x={56 + i * 126} y="104" fontSize="11" fontWeight="800" fill={c[2]}>{c[0]}</text>
          <circle cx={98 + i * 126} cy="100" r="9" fill={c[2]} opacity=".15" />
          <text x={98 + i * 126} y="104" textAnchor="middle" fontSize="10" fontWeight="800" fill={c[2]}>{c[1]}</text>
          {[0, 1, 2].map((j) => (
            <g key={j} className={j === 0 ? 'fa-float' : ''} style={{ animationDelay: i * 0.4 + 's' }}>
              <rect x={52 + i * 126} y={118 + j * 48} width="102" height="40" rx="9" fill="#fff" stroke="#E3E8F6" />
              <circle cx={68 + i * 126} cy={138 + j * 48} r="9" fill={[BLUE, PUR, SFR][(i + j) % 3]} opacity=".85" />
              <rect x={83 + i * 126} y={131 + j * 48} width="52" height="6" rx="3" fill="#C9D3EC" />
              <rect x={83 + i * 126} y={143 + j * 48} width="34" height="5" rx="2.5" fill="#E3E8F6" />
            </g>
          ))}
        </g>
      ))}
    </Win>
    <Chip x="244" y="14" w="192" text="Reminder: call Priya, 4 PM" fill={INK} />
  </>
);

const Accounting = () => (
  <>
    <Win title="AZAAD · Ledger">
      <text x="48" y="102" fontSize="15" fontWeight="800" fill={INK}>Mehta Foods A/c</text>
      <rect x="48" y="114" width="368" height="22" rx="7" fill={BLUE_L} />
      {[['Date', 58], ['Particulars', 110], ['Dr', 296], ['Cr', 344], ['Bal', 394]].map((h) => (
        <text key={h[0]} x={h[1]} y="129" fontSize="9.5" fontWeight="800" fill={BLUE}>{h[0]}</text>
      ))}
      {[['02 Dec', 'Sales inv #1038', '8,200', '', '8,200'], ['04 Dec', 'Receipt · UPI', '', '5,000', '3,200'], ['07 Dec', 'Sales inv #1042', '12,450', '', '15,650'], ['09 Dec', 'Receipt · Bank', '', '9,000', '6,650']].map((r, i) => (
        <g key={r[0]}>
          {i % 2 === 0 && <rect x="48" y={140 + i * 24} width="368" height="24" rx="6" fill="#F7F9FF" />}
          <text x="58" y={156 + i * 24} fontSize="10" fill={MUTE}>{r[0]}</text>
          <text x="110" y={156 + i * 24} fontSize="10.5" fill={INK}>{r[1]}</text>
          <text x="296" y={156 + i * 24} fontSize="10.5" fill={INK}>{r[2]}</text>
          <text x="344" y={156 + i * 24} fontSize="10.5" fill={GRN}>{r[3]}</text>
          <text x="394" y={156 + i * 24} fontSize="10.5" fontWeight="700" fill={INK}>{r[4]}</text>
        </g>
      ))}
    </Win>
    <Chip x="258" y="14" w="178" text="12 bank entries matched ✓" fill={GRN} />
  </>
);

const Reports = () => (
  <>
    <Win title="AZAAD · Reports">
      <text x="48" y="102" fontSize="15" fontWeight="800" fill={INK}>Profit and loss</text>
      {[44, 62, 50, 78, 66, 96].map((h, i) => (
        <rect key={i} className="fa-bar" style={{ animationDelay: i * 0.12 + 's' }} x={52 + i * 36} y={248 - h} width="24" height={h} rx="7" fill={i === 5 ? BLUE : '#B9C8F5'} />
      ))}
      <circle cx="350" cy="170" r="44" fill="none" stroke="#E8EDFF" strokeWidth="18" />
      <circle className="fa-ring" cx="350" cy="170" r="44" fill="none" stroke={BLUE} strokeWidth="18" strokeDasharray="150 276" strokeLinecap="round" transform="rotate(-90 350 170)" />
      <circle cx="350" cy="170" r="44" fill="none" stroke={YEL} strokeWidth="18" strokeDasharray="58 276" strokeDashoffset="-158" strokeLinecap="round" transform="rotate(-90 350 170)" />
      <text x="350" y="175" textAnchor="middle" fontSize="15" fontWeight="800" fill={INK}>+18%</text>
    </Win>
    <Chip x="290" y="14" w="146" text="Report ready · PDF" fill={BLUE} />
  </>
);

const Mobile = () => (
  <>
    <g transform="rotate(-4 150 150)">
      <rect x="86" y="34" width="150" height="300" rx="26" fill="#17161B" />
      <rect x="93" y="41" width="136" height="286" rx="20" fill="#F7F9FF" />
      <rect x="140" y="47" width="42" height="9" rx="4.5" fill="#17161B" />
      <text x="106" y="82" fontSize="8.5" fontWeight="800" fill={BLUE}>AZAAD</text>
      <text x="106" y="98" fontSize="13" fontWeight="800" fill={INK}>Today</text>
      <rect x="106" y="108" width="52" height="40" rx="10" fill="#E8EDFF" />
      <rect x="164" y="108" width="52" height="40" rx="10" fill="#DDF2DF" />
      <text x="113" y="124" fontSize="7" fill={MUTE}>Sales</text><text x="113" y="140" fontSize="12" fontWeight="800" fill={BLUE}>₹48K</text>
      <text x="171" y="124" fontSize="7" fill={MUTE}>Paid</text><text x="171" y="140" fontSize="12" fontWeight="800" fill={GRN}>23</text>
      <rect x="106" y="154" width="110" height="60" rx="10" fill="#fff" stroke="#E3E8F6" />
      {[14, 26, 18, 34, 26, 42].map((h, i) => <rect key={i} className="fa-bar" style={{ animationDelay: i * 0.1 + 's' }} x={113 + i * 17} y={208 - h} width="10" height={h} rx="3" fill={BLUE} />)}
      <rect x="106" y="222" width="110" height="24" rx="12" fill={BLUE} />
      <text x="161" y="238" textAnchor="middle" fontSize="9" fontWeight="800" fill="#fff">Create invoice ↗</text>
    </g>
    <Chip x="236" y="64" w="196" text="Payment received ₹12,450" fill={GRN} />
    <Chip x="250" y="118" w="182" text="Low stock: Sugar 5 kg" fill={SFR} color={INK} delay={0.6} />
    <Chip x="270" y="172" w="162" text="Works offline ✓" fill={INK} delay={1.2} />
  </>
);

const ART = { Billing, Inventory, Sales, Purchases, CRM: Crm, Accounting, Reports, 'Mobile app': Mobile };

export default function FeatureArt({ name }) {
  const Art = ART[name] || Billing;
  return (
    <svg viewBox="0 0 460 260" role="img" aria-hidden="true" focusable="false" className="fk-svg">
      <Art />
    </svg>
  );
}
