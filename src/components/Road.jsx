function Wheel({ cx }) {
  return (
    <>
      <circle cx={cx} cy="86" r="15" fill="#18171C" />
      <g className="wh">
        <circle cx={cx} cy="86" r="7" fill="#D7C4E6" />
        <path d={`M${cx} 79v14M${cx - 7} 86h14`} stroke="#18171C" strokeWidth="2" />
      </g>
    </>
  );
}

/* Decorative road: the truck and plane cross the screen once per cycle (see --cycle in style.css) */
export default function Road() {
  return (
    <section className="roadsec" aria-hidden="true">
      <div className="road">
        <div className="city" />
        <div className="plane">
          <svg viewBox="0 0 60 40"><path d="M2 20L58 2 40 38 28 24z" fill="#8B5CF6" /><path d="M28 24L58 2 34 28z" fill="#6D4BD8" /></svg>
        </div>
        <div className="truckw" id="truckw">
          <svg viewBox="0 0 220 110">
            <path d="M-40 40h40M-30 56h30M-44 72h44" stroke="#B59AC6" strokeWidth="4" strokeLinecap="round" opacity=".6" />
            <rect x="10" y="18" width="124" height="62" rx="9" fill="#4338E0" />
            <rect x="10" y="60" width="124" height="20" rx="6" fill="#3730A3" />
            <text x="72" y="49" textAnchor="middle" fontSize="20" fontWeight="800" fill="#fff" fontFamily="Montserrat,sans-serif">AZAAD</text>
            <path d="M134 36h38l26 24v22h-64z" fill="#B59AC6" />
            <path d="M146 44h22l16 15h-38z" fill="#EEF4FF" />
            <Wheel cx={45} /><Wheel cx={100} /><Wheel cx={168} />
          </svg>
        </div>
        <div className="lane" />
      </div>
    </section>
  );
}
