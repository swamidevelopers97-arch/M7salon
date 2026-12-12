import type { BrandId } from "../data";

/** Original typographic lockups — identification marks, not copied trademark artwork. */
export function BrandMark({ id }: { id: BrandId }) {
  if (id === "shills") {
    return (
      <svg viewBox="0 0 320 110" className="h-16 w-auto max-w-[78%]" role="img" aria-label="Shills Professional">
        <text
          x="160"
          y="52"
          textAnchor="middle"
          fontFamily='"Cormorant Garamond", serif'
          fontSize="52"
          fontWeight="600"
          letterSpacing="2"
          fill="#1A1A1A"
        >
          SHILLS
          <tspan fontSize="16" dy="-22">
            ®
          </tspan>
        </text>
        <text
          x="148"
          y="86"
          textAnchor="middle"
          fontFamily="Jost, sans-serif"
          fontSize="15"
          fontWeight="500"
          letterSpacing="7"
          fill="#1A1A1A"
        >
          PROFESSIONAL
        </text>
      </svg>
    );
  }

  if (id === "alga") {
    return (
      <svg viewBox="0 0 320 120" className="h-[4.6rem] w-auto max-w-[70%]" role="img" aria-label="Alga Apothecary">
        <text
          x="160"
          y="72"
          textAnchor="middle"
          fontFamily='"Great Vibes", cursive'
          fontSize="68"
          fill="#1C1C1C"
        >
          Alga
        </text>
        <text
          x="160"
          y="102"
          textAnchor="middle"
          fontFamily="Jost, sans-serif"
          fontSize="11"
          fontWeight="500"
          letterSpacing="6.5"
          fill="#1C1C1C"
        >
          APOTHECARY
        </text>
      </svg>
    );
  }

  if (id === "lotus") {
    return (
      <svg viewBox="0 0 340 120" className="h-16 w-auto max-w-[78%]" role="img" aria-label="Lotus Professional">
        <g fill="#7A3052">
          <text
            x="78"
            y="62"
            fontFamily='"Cormorant Garamond", serif'
            fontSize="46"
            fontWeight="600"
            letterSpacing="3"
          >
            L
          </text>
          <g transform="translate(132 46)">
            <ellipse cx="0" cy="-2" rx="5.2" ry="13" />
            <ellipse cx="0" cy="-2" rx="5.2" ry="13" transform="rotate(45)" />
            <ellipse cx="0" cy="-2" rx="5.2" ry="13" transform="rotate(90)" />
            <ellipse cx="0" cy="-2" rx="5.2" ry="13" transform="rotate(135)" />
            <circle r="4.2" fill="#F7F2EA" />
            <circle r="2.4" />
          </g>
          <text
            x="156"
            y="62"
            fontFamily='"Cormorant Garamond", serif'
            fontSize="46"
            fontWeight="600"
            letterSpacing="3"
          >
            TUS
          </text>
          <text
            x="170"
            y="92"
            textAnchor="middle"
            fontFamily="Jost, sans-serif"
            fontSize="13"
            fontWeight="500"
            letterSpacing="5.5"
          >
            PROFESSIONAL
          </text>
        </g>
      </svg>
    );
  }

  if (id === "loreal") {
    return (
      <svg viewBox="0 0 340 110" className="h-16 w-auto max-w-[82%]" role="img" aria-label="L'Oréal Professionnel">
        <text
          x="170"
          y="48"
          textAnchor="middle"
          fontFamily='"Cormorant Garamond", serif'
          fontSize="34"
          fontWeight="600"
          letterSpacing="1.5"
          fill="#1A1A1A"
        >
          L&apos;ORÉAL
        </text>
        <rect x="118" y="58" width="104" height="1.5" fill="#C2A06A" />
        <text
          x="170"
          y="82"
          textAnchor="middle"
          fontFamily="Jost, sans-serif"
          fontSize="12"
          fontWeight="500"
          letterSpacing="5"
          fill="#1A1A1A"
        >
          PROFESSIONNEL
        </text>
      </svg>
    );
  }

  if (id === "wella") {
    return (
      <svg viewBox="0 0 320 110" className="h-16 w-auto max-w-[76%]" role="img" aria-label="Wella Professionals">
        <text
          x="160"
          y="52"
          textAnchor="middle"
          fontFamily="Jost, sans-serif"
          fontSize="36"
          fontWeight="600"
          letterSpacing="10"
          fill="#111"
        >
          WELLA
        </text>
        <path d="M96 62 Q128 74 160 62 T224 62" fill="none" stroke="#111" strokeWidth="1.4" />
        <text
          x="160"
          y="90"
          textAnchor="middle"
          fontFamily="Jost, sans-serif"
          fontSize="11"
          fontWeight="500"
          letterSpacing="4.5"
          fill="#111"
        >
          PROFESSIONALS
        </text>
      </svg>
    );
  }

  if (id === "schwarzkopf") {
    return (
      <svg viewBox="0 0 360 110" className="h-16 w-auto max-w-[86%]" role="img" aria-label="Schwarzkopf Professional">
        <text
          x="180"
          y="50"
          textAnchor="middle"
          fontFamily='"Cormorant Garamond", serif'
          fontSize="30"
          fontWeight="600"
          letterSpacing="1"
          fill="#16120E"
        >
          SCHWARZKOPF
        </text>
        <text
          x="180"
          y="78"
          textAnchor="middle"
          fontFamily="Jost, sans-serif"
          fontSize="11"
          fontWeight="500"
          letterSpacing="6"
          fill="#16120E"
        >
          PROFESSIONAL
        </text>
      </svg>
    );
  }

  if (id === "matrix") {
    return (
      <svg viewBox="0 0 300 100" className="h-14 w-auto max-w-[70%]" role="img" aria-label="Matrix">
        <text
          x="150"
          y="62"
          textAnchor="middle"
          fontFamily="Jost, sans-serif"
          fontSize="40"
          fontWeight="700"
          fontStyle="italic"
          letterSpacing="6"
          fill="#B4232C"
        >
          MATRIX
        </text>
      </svg>
    );
  }

  if (id === "olaplex") {
    return (
      <svg viewBox="0 0 320 100" className="h-14 w-auto max-w-[74%]" role="img" aria-label="Olaplex">
        <polygon points="28,50 40,29 64,29 76,50 64,71 40,71" fill="none" stroke="#111" strokeWidth="1.6" />
        <text
          x="178"
          y="60"
          textAnchor="middle"
          fontFamily="Jost, sans-serif"
          fontSize="32"
          fontWeight="600"
          letterSpacing="6"
          fill="#111"
        >
          OLAPLEX
        </text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 340 110" className="h-16 w-auto max-w-[80%]" role="img" aria-label="Moroccanoil">
      <text
        x="170"
        y="58"
        textAnchor="middle"
        fontFamily='"Cormorant Garamond", serif'
        fontSize="36"
        fontWeight="500"
        letterSpacing="1"
        fill="#8A6230"
      >
        MOROCCANOIL
      </text>
      <path d="M250 28c0 8-6 12-6 18a6 6 0 0 0 12 0c0-6-6-10-6-18z" fill="#C2A06A" />
    </svg>
  );
}
