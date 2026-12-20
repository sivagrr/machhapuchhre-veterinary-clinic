import type { ReactNode } from "react";

export type ShopArtKind =
  | "dewormer-bolus"
  | "dewormer-drench"
  | "dewormer-tablets"
  | "spot-on"
  | "flea-shampoo"
  | "iodine-antiseptic"
  | "wound-spray"
  | "multivitamin-drops"
  | "puppy-food"
  | "adult-dog-food"
  | "cat-food"
  | "dog-treats"
  | "collar-leash"
  | "steel-bowls"
  | "cat-litter"
  | "grooming-kit"
  | "dog-muzzle"
  | "mineral-mixture"
  | "calcium-supplement"
  | "liver-tonic"
  | "electrolyte-powder"
  | "poultry-vitamins"
  | "teat-dip"
  | "poultry-equipment";

/* Palette sampled from the supplied shop-and-farm illustrations. */
const INK = "#073e2a";
const CREAM = "#fffef9";
const GREEN = "#66b43d";
const LIME = "#a7d877";
const PINK = "#f6b4a5";
const GOLD = "#f4d27f";
const SAGE = "#88b96d";

function Paw({ x, y, scale = 1, fill = INK }: { x: number; y: number; scale?: number; fill?: string }) {
  return <g transform={`translate(${x} ${y}) scale(${scale})`} fill={fill} stroke="none">
    <path d="M0 -2 C-6 -5 -12 -1 -11 5 C-10 11 -4 12 0 17 C4 12 10 11 11 5 C12 -1 6 -5 0 -2 Z" />
    <ellipse cx="-14" cy="-4" rx="3.2" ry="4.8" transform="rotate(-24 -14 -4)" />
    <ellipse cx="-5.3" cy="-11" rx="3.5" ry="5.2" transform="rotate(-8 -5.3 -11)" />
    <ellipse cx="5.3" cy="-11" rx="3.5" ry="5.2" transform="rotate(8 5.3 -11)" />
    <ellipse cx="14" cy="-4" rx="3.2" ry="4.8" transform="rotate(24 14 -4)" />
  </g>;
}

function Bone({ x, y, scale = 1, rotate = 0, fill = GOLD }: { x: number; y: number; scale?: number; rotate?: number; fill?: string }) {
  const shapes = <>
    <rect x="-11" y="-4.5" width="22" height="9" rx="4.5" />
    <circle cx="-10" cy="-5" r="5" />
    <circle cx="-10" cy="5" r="5" />
    <circle cx="10" cy="-5" r="5" />
    <circle cx="10" cy="5" r="5" />
  </>;
  return <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`}>
    <g fill={INK} stroke={INK} strokeWidth="5">{shapes}</g>
    <g fill={fill} stroke="none">{shapes}</g>
  </g>;
}

const art: Record<ShopArtKind, ReactNode> = {
  /* ------------------------------ Medicines ------------------------------ */
  "dewormer-bolus": <>
    <g transform="rotate(-28 64 62)">
      <rect x="22" y="43" width="84" height="38" rx="19" fill={CREAM} />
      <path d="M64 43h23a19 19 0 0 1 0 38H64z" fill={GREEN} stroke="none" />
      <rect x="22" y="43" width="84" height="38" rx="19" fill="none" />
      <path d="M64 43v38" />
      <path d="M36 54h12" stroke={SAGE} strokeWidth="3" />
      <path d="M84 57v10M79 62h10" stroke={CREAM} strokeWidth="3.2" />
    </g>
    <g transform="translate(95 85)">
      <circle r="16" fill={GOLD} />
      <path d="M-10 -9 C-15 -13 -14 -18 -9 -18 M10 -9 C15 -13 14 -18 9 -18" strokeWidth="3" fill={GOLD} />
      <ellipse cx="0" cy="3" rx="9" ry="6.5" fill={PINK} strokeWidth="3" />
      <circle cx="-3.5" cy="3" r="1.4" fill={INK} stroke="none" />
      <circle cx="3.5" cy="3" r="1.4" fill={INK} stroke="none" />
    </g>
  </>,
  "dewormer-drench": <>
    <g transform="rotate(-10 62 66)">
      <path d="M34 64 H28 C12 64 12 86 24 88 C30 89 34 86 34 82" fill="none" stroke={INK} strokeWidth="9.5" />
      <path d="M34 64 H28 C12 64 12 86 24 88 C30 89 34 86 34 82" fill="none" stroke={PINK} strokeWidth="4.2" />
      <rect x="82" y="40" width="10" height="50" rx="5" fill={GOLD} />
      <rect x="90" y="56" width="15" height="16" rx="3" fill={GOLD} />
      <circle cx="110" cy="64" r="10" fill={PINK} />
      <circle cx="110" cy="64" r="4" fill={CREAM} strokeWidth="3" />
      <rect x="32" y="46" width="52" height="36" rx="15" fill={GREEN} />
      <rect x="42" y="54" width="27" height="20" rx="7" fill={CREAM} strokeWidth="3" />
      <path d="M49 60h6M55 60v8" stroke={SAGE} strokeWidth="2.4" />
      <path d="M39 53 C40 50 43 49 46 49" stroke={LIME} strokeWidth="2.6" />
    </g>
  </>,
  "dewormer-tablets": <>
    <circle cx="80" cy="48" r="21" fill={GOLD} />
    <path d="M74 34 C82 36 87 42 88 50" stroke={CREAM} strokeWidth="3" />
    <circle cx="52" cy="70" r="27" fill={PINK} />
    <path d="M33 66 A19 19 0 0 1 40 53" stroke={CREAM} strokeWidth="3" />
    <Paw x={52} y={69} scale={0.84} fill={INK} />
    <path d="M98 32v8M94 36h8" stroke={SAGE} strokeWidth="3" />
  </>,
  "spot-on": <>
    <g transform="rotate(8 64 64)">
      <rect x="53" y="18" width="22" height="19" rx="6" fill={GREEN} />
      <path d="M59 24v7M65 24v7M71 24v7" stroke={LIME} strokeWidth="2.4" />
      <path d="M64 34 C54 49 38 61 38 78 C38 93 49 104 64 104 C79 104 90 93 90 78 C90 61 74 49 64 34 Z" fill={LIME} />
      <path d="M48 82 C49 90 54 95 61 97" stroke={CREAM} strokeWidth="3.2" />
      <Paw x={64} y={78} scale={0.78} fill={INK} />
    </g>
    <path d="M25 34v8M21 38h8" stroke={SAGE} strokeWidth="3" />
    <path d="M101 48v7M97.5 51.5h7" stroke={GREEN} strokeWidth="2.8" />
  </>,
  "flea-shampoo": <>
    <circle cx="98" cy="47" r="8" fill={CREAM} />
    <path d="M93.5 45 A5 5 0 0 1 97 41.5" stroke={SAGE} strokeWidth="2.2" />
    <circle cx="106" cy="62" r="5.5" fill={PINK} />
    <circle cx="95" cy="32" r="4.5" fill={LIME} />
    <circle cx="24" cy="46" r="6.5" fill={PINK} />
    <circle cx="30" cy="59" r="4" fill={CREAM} />
    <rect x="57" y="31" width="14" height="12" rx="3" fill={LIME} />
    <rect x="46" y="19" width="28" height="14" rx="6" fill={PINK} />
    <rect x="71" y="22" width="16" height="8" rx="4" fill={GOLD} />
    <rect x="40" y="39" width="48" height="66" rx="16" fill={GREEN} />
    <path d="M46 55 C46 50 48 47 52 46" stroke={LIME} strokeWidth="2.8" />
    <rect x="47" y="56" width="34" height="34" rx="10" fill={CREAM} strokeWidth="3.5" />
    <Paw x={64} y={69} scale={0.64} fill={GREEN} />
  </>,
  "iodine-antiseptic": <>
    <rect x="53" y="38" width="22" height="13" rx="3" fill={CREAM} />
    <rect x="36" y="46" width="56" height="58" rx="16" fill={PINK} />
    <rect x="47" y="25" width="34" height="16" rx="5" fill={GREEN} />
    <path d="M55 30v6M64 30v6M73 30v6" stroke={LIME} strokeWidth="2.4" />
    <path d="M45 59 C46 54 49 52 54 52" stroke={CREAM} strokeWidth="2.8" />
    <rect x="45" y="61" width="38" height="29" rx="9" fill={CREAM} strokeWidth="3.5" />
    <path d="M64 67v17M55.5 75.5h17" stroke={GREEN} strokeWidth="6" />
    <path d="M27 36v8M23 40h8" stroke={SAGE} strokeWidth="3" />
  </>,
  "wound-spray": <>
    <path d="M101 32l4-2M103 39l5 1M107 29l2-2" stroke={SAGE} strokeWidth="2.6" />
    <rect x="54" y="44" width="24" height="14" rx="3" fill={GREEN} />
    <rect x="42" y="55" width="48" height="49" rx="14" fill={LIME} />
    <path d="M48 68 C48 63 51 61 55 61" stroke={CREAM} strokeWidth="2.8" />
    <rect x="46" y="30" width="36" height="17" rx="8" fill={GREEN} />
    <rect x="80" y="33" width="16" height="9" rx="4" fill={GOLD} />
    <path d="M76 46 L89 64 L83 67 L71 49 Z" fill={PINK} />
    <rect x="49" y="66" width="34" height="26" rx="9" fill={CREAM} strokeWidth="3.5" />
    <path d="M64 71v16M56 79h16" stroke={GREEN} strokeWidth="5.5" />
  </>,
  "multivitamin-drops": <>
    <path d="M28 34v8M24 38h8" stroke={SAGE} strokeWidth="3" />
    <circle cx="64" cy="32" r="15" fill={PINK} />
    <path d="M54 30 C54 25 58 22 63 22" stroke={CREAM} strokeWidth="2.8" />
    <rect x="52" y="42" width="24" height="13" rx="4" fill={GREEN} />
    <rect x="47" y="53" width="34" height="51" rx="12" fill={GOLD} />
    <path d="M52 64 C52 61 54 60 57 60" stroke={CREAM} strokeWidth="2.6" />
    <rect x="46" y="66" width="36" height="25" rx="8" fill={CREAM} strokeWidth="3.5" />
    <path d="M64 86 C57 81 53.5 77 53.5 72.5 C53.5 68 59 67 64 71 C69 67 74.5 68 74.5 72.5 C74.5 77 71 81 64 86 Z" fill={PINK} strokeWidth="3" />
    <path d="M101 68 C98 74 93 78 93 84 A8 8 0 0 0 109 84 C109 78 104 74 101 68 Z" fill={GREEN} />
    <path d="M97 84 C97 86.5 99 88.5 101.5 89" stroke={CREAM} strokeWidth="2.2" />
  </>,

  /* ------------------------------- Pet food ------------------------------- */
  "puppy-food": <>
    <rect x="43" y="28" width="42" height="77" rx="13" fill={PINK} stroke="none" />
    <path d="M43 46 V41 C43 33 48 28 56 28 H72 C80 28 85 33 85 41 V46 Z" fill={GREEN} stroke="none" />
    <path d="M43 46 H85" strokeWidth="3" />
    <rect x="43" y="28" width="42" height="77" rx="13" fill="none" />
    <path d="M52 37h8M68 37h8" stroke={LIME} strokeWidth="2.6" />
    <circle cx="64" cy="68" r="17" fill={CREAM} strokeWidth="3.5" />
    <Paw x={64} y={68} scale={0.7} fill={GREEN} />
    <path d="M48 53v6M45 56h6M80 92v6M77 95h6" stroke={CREAM} strokeWidth="2.4" />
  </>,
  "adult-dog-food": <>
    <rect x="36" y="26" width="56" height="79" rx="14" fill={GREEN} stroke="none" />
    <path d="M36 47 V40 C36 32 42 26 50 26 H78 C86 26 92 32 92 40 V47 Z" fill={GOLD} stroke="none" />
    <path d="M36 47 H92" strokeWidth="3" />
    <rect x="36" y="26" width="56" height="79" rx="14" fill="none" />
    <path d="M48 37h9M71 37h9" stroke={CREAM} strokeWidth="2.6" />
    <circle cx="64" cy="69" r="18" fill={CREAM} strokeWidth="3.5" />
    <Bone x={64} y={69} scale={0.98} fill={GOLD} />
    <circle cx="49" cy="94" r="2.4" fill={LIME} stroke="none" />
    <circle cx="57" cy="96" r="1.8" fill={LIME} stroke="none" />
  </>,
  "cat-food": <>
    <rect x="40" y="28" width="48" height="77" rx="14" fill={GOLD} stroke="none" />
    <path d="M40 46 V41 C40 33 46 28 54 28 H74 C82 28 88 33 88 41 V46 Z" fill={PINK} stroke="none" />
    <path d="M40 46 H88" strokeWidth="3" />
    <rect x="40" y="28" width="48" height="77" rx="14" fill="none" />
    <path d="M49 37h8M71 37h8" stroke={CREAM} strokeWidth="2.6" />
    <circle cx="64" cy="68" r="18" fill={CREAM} strokeWidth="3.5" />
    <path d="M52 67 L53.5 56 L60.5 60 C63 59 65 59 67.5 60 L74.5 56 L76 67 C77.5 75 72 80 64 80 C56 80 50.5 75 52 67 Z" fill={GREEN} strokeWidth="3" />
    <circle cx="60" cy="68" r="1.6" fill={INK} stroke="none" />
    <circle cx="68" cy="68" r="1.6" fill={INK} stroke="none" />
    <path d="M62.4 72.5 L64 74 L65.6 72.5 Z" fill={PINK} stroke="none" />
    <path d="M52 71h-4M76 71h4" strokeWidth="2.2" />
    <circle cx="72" cy="95" r="2.4" fill={GREEN} stroke="none" />
    <circle cx="80" cy="92" r="1.8" fill={GREEN} stroke="none" />
  </>,
  "dog-treats": <>
    <Bone x={97} y={91} scale={0.72} rotate={22} fill={PINK} />
    <rect x="38" y="42" width="50" height="61" rx="16" fill={CREAM} />
    <path d="M45 82 C45 77 47 75 50 74" stroke={SAGE} strokeWidth="2.6" />
    <rect x="35" y="26" width="56" height="19" rx="7" fill={GREEN} />
    <path d="M48 33v5M57 33v5M66 33v5" stroke={LIME} strokeWidth="2.4" />
    <Bone x={63} y={72} scale={1.08} rotate={-14} fill={GOLD} />
    <path d="M28 52v8M24 56h8" stroke={SAGE} strokeWidth="3" />
  </>,

  /* ------------------------------ Accessories ----------------------------- */
  "collar-leash": <>
    <path d="M92 63 C108 58 115 44 106 34 C98 25 84 31 89 42 C93 51 105 50 110 41" fill="none" stroke={INK} strokeWidth="9.5" />
    <path d="M92 63 C108 58 115 44 106 34 C98 25 84 31 89 42 C93 51 105 50 110 41" fill="none" stroke={GREEN} strokeWidth="4.2" />
    <ellipse cx="62" cy="74" rx="30" ry="23" fill="none" stroke={INK} strokeWidth="10" />
    <ellipse cx="62" cy="74" rx="30" ry="23" fill="none" stroke={PINK} strokeWidth="5" />
    <path d="M45 59 C50 55 56 53 62 53" fill="none" stroke={CREAM} strokeWidth="2.4" />
    <g transform="rotate(14 91 70)">
      <rect x="83" y="58" width="16" height="24" rx="5" fill={GOLD} />
      <path d="M91 64v12" stroke={SAGE} strokeWidth="2.6" />
    </g>
    <circle cx="62" cy="101" r="11" fill={GOLD} />
    <Paw x={62} y={103} scale={0.42} fill={INK} />
  </>,
  "steel-bowls": <>
    <path d="M78 24 C74 31 69 36 69 41 A9 9 0 0 0 87 41 C87 36 82 31 78 24 Z" fill={GREEN} />
    <path d="M99 31 C96 36 92 40 92 44 A7 7 0 0 0 106 44 C106 40 102 36 99 31 Z" fill={PINK} strokeWidth="3.5" />
    <path d="M66 54 H108 L103 73 C102 79 98 82 92 82 H80 C74 82 70 79 69 73 Z" fill={LIME} />
    <rect x="64" y="49" width="46" height="11" rx="5.5" fill={GREEN} />
    <path d="M76 60 C76 64 78 66 81 67" stroke={CREAM} strokeWidth="2.4" />
    <path d="M16 76 H94 L88 98 C86 103 82 105 76 105 H36 C30 105 26 103 24 98 Z" fill={CREAM} />
    <rect x="14" y="70" width="82" height="12" rx="6" fill={GREEN} />
    <path d="M31 92 H48" stroke={SAGE} strokeWidth="3" />
    <path d="M32 75 H42" stroke={LIME} strokeWidth="2.6" />
    <path d="M20 30v8M16 34h8" stroke={SAGE} strokeWidth="3" />
  </>,
  "cat-litter": <>
    <path d="M86 60 L101 27" fill="none" stroke={INK} strokeWidth="10" />
    <path d="M86 60 L101 27" fill="none" stroke={GOLD} strokeWidth="4.4" />
    <circle cx="101" cy="27" r="6.5" fill={GOLD} />
    <path d="M32 66 C36 53 48 45 62 51 C73 43 89 48 96 66 Z" fill={CREAM} />
    <g fill={SAGE} stroke="none">
      <circle cx="44" cy="59" r="1.8" /><circle cx="52" cy="55" r="1.6" /><circle cx="62" cy="54" r="1.9" /><circle cx="71" cy="56" r="1.6" /><circle cx="80" cy="58" r="1.8" /><circle cx="56" cy="61" r="1.4" /><circle cx="72" cy="62" r="1.4" />
    </g>
    <rect x="18" y="62" width="92" height="14" rx="7" fill={PINK} />
    <path d="M24 76 H104 L96 100 C94 104 91 105 86 105 H42 C37 105 34 104 32 100 Z" fill={GREEN} />
    <path d="M31 83 C32 80 34 78 37 78" stroke={LIME} strokeWidth="2.6" />
    <Paw x={64} y={87} scale={0.52} fill={CREAM} />
  </>,
  "grooming-kit": <>
    <g transform="rotate(-18 52 64)">
      <rect x="44" y="63" width="16" height="43" rx="8" fill={PINK} />
      <rect x="40" y="57" width="24" height="12" rx="4" fill={GOLD} />
      <ellipse cx="52" cy="40" rx="29" ry="23" fill={GREEN} />
      <ellipse cx="52" cy="40" rx="19" ry="14" fill={LIME} strokeWidth="3" />
      <path d="M42 36v9M48 34v13M54 33v15M60 34v13M66 36v9" stroke={INK} strokeWidth="2.2" />
    </g>
    <g transform="translate(94 86) rotate(-6) scale(0.95)">
      <g transform="rotate(-16)">
        <rect x="1" y="-5" width="32" height="10" rx="5" fill={GOLD} />
      </g>
      <g transform="rotate(20)">
        <rect x="1" y="-5" width="32" height="10" rx="5" fill={PINK} />
      </g>
      <path d="M-2 -4 L-16 -13 C-21 -16 -25 -11 -21 -7 L-4 4 Z" fill={CREAM} />
      <path d="M-2 4 L-16 13 C-21 16 -25 11 -21 7 L-4 -4 Z" fill={CREAM} />
      <circle cx="0" cy="0" r="5.5" fill={CREAM} strokeWidth="3" />
    </g>
    <path d="M30 84v8M26 88h8" stroke={SAGE} strokeWidth="3" />
  </>,
  "dog-muzzle": <>
    <path d="M45 32 C31 23 17 32 19 54 C20 66 29 74 39 68 C45 62 47 48 45 32 Z" fill={PINK} />
    <path d="M83 32 C97 23 111 32 109 54 C108 66 99 74 89 68 C83 62 81 48 83 32 Z" fill={PINK} />
    <path d="M32 52 C32 32 46 24 64 24 C82 24 96 32 96 52 V66 C96 82 82 94 64 94 C46 94 32 82 32 66 Z" fill={GOLD} />
    <path d="M42 40 C47 33 54 30 61 29" stroke={CREAM} strokeWidth="2.6" />
    <circle cx="49" cy="52" r="3.4" fill={INK} stroke="none" />
    <circle cx="79" cy="52" r="3.4" fill={INK} stroke="none" />
    <circle cx="50.1" cy="50.8" r="1" fill={CREAM} stroke="none" />
    <circle cx="80.1" cy="50.8" r="1" fill={CREAM} stroke="none" />
    <rect x="27" y="68" width="74" height="12" rx="6" fill={GREEN} />
    <path d="M44 69 C44 62 50 59 64 59 C78 59 84 62 84 69 L86 82 C88 94 78 103 64 103 C50 103 40 94 42 82 Z" fill={LIME} />
    <path d="M55 61 C52 75 52 93 58 102 M64 60 V103 M73 61 C76 75 76 93 70 102 M46 73 C55 71 73 71 82 73 M45 86 C56 88 72 88 83 86" fill="none" stroke={INK} strokeWidth="3" />
    <path d="M49 66 C52 63 57 62 61 62" fill="none" stroke={CREAM} strokeWidth="2.2" />
    <circle cx="94" cy="74" r="4.5" fill={GOLD} strokeWidth="3" />
  </>,

  /* -------------------------- Livestock & poultry ------------------------- */
  "mineral-mixture": <>
    <path d="M40 45 C42 22 86 22 88 45" fill="none" strokeWidth="4.5" />
    <circle cx="49" cy="41" r="6.5" fill={GOLD} />
    <circle cx="63" cy="38" r="7.5" fill={LIME} />
    <circle cx="78" cy="42" r="6" fill={GOLD} />
    <path d="M34 52 H94 L88 99 C87 103 84 105 80 105 H48 C44 105 41 103 40 99 Z" fill={GREEN} />
    <rect x="29" y="42" width="70" height="14" rx="7" fill={LIME} />
    <path d="M43 65 C44 61 47 59 51 59" stroke={CREAM} strokeWidth="2.8" />
    <circle cx="64" cy="76" r="15" fill={CREAM} strokeWidth="3.5" />
    <path d="M54 70 C51 66 53 63 57 65 M74 70 C77 66 75 63 71 65" strokeWidth="2.6" />
    <ellipse cx="64" cy="77" rx="9" ry="6.5" fill={PINK} strokeWidth="3" />
    <circle cx="60.5" cy="77" r="1.4" fill={INK} stroke="none" />
    <circle cx="67.5" cy="77" r="1.4" fill={INK} stroke="none" />
  </>,
  "calcium-supplement": <>
    <path d="M38 62 H32 C24 62 21 68 21 74 C21 80 24 86 32 86 H38" fill="none" />
    <path d="M90 62 H96 C104 62 107 68 107 74 C107 80 104 86 96 86 H90" fill="none" />
    <rect x="36" y="46" width="56" height="58" rx="16" fill={CREAM} />
    <path d="M43 62 C44 57 47 55 51 55" stroke={LIME} strokeWidth="2.8" />
    <rect x="42" y="31" width="44" height="19" rx="7" fill={GREEN} />
    <path d="M50 37v6M58 37v6M66 37v6M74 37v6" stroke={LIME} strokeWidth="2.4" />
    <path d="M64 62 C59 70 51 76 51 84 A13 13 0 0 0 77 84 C77 76 69 70 64 62 Z" fill={GREEN} />
    <path d="M57 84 C57 87.5 59 90 62 91" stroke={CREAM} strokeWidth="2.4" />
    <path d="M98 42v8M94 46h8" stroke={SAGE} strokeWidth="3" />
  </>,
  "liver-tonic": <>
    <rect x="53" y="36" width="22" height="12" rx="3" fill={LIME} />
    <rect x="38" y="44" width="52" height="61" rx="15" fill={GOLD} />
    <rect x="49" y="24" width="30" height="16" rx="5" fill={GREEN} />
    <path d="M56 29v6M64 29v6M72 29v6" stroke={LIME} strokeWidth="2.4" />
    <path d="M46 56 C47 52 50 50 54 50" stroke={CREAM} strokeWidth="2.8" />
    <rect x="45" y="62" width="38" height="29" rx="9" fill={CREAM} strokeWidth="3.5" />
    <path d="M54 83 C54 73 62 68 72 68 C72 77 66 83 54 83 Z" fill={GREEN} strokeWidth="3" />
    <path d="M57 80 C61 76 65 73 69 71" stroke={CREAM} strokeWidth="2.2" />
    <path d="M27 36v8M23 40h8" stroke={SAGE} strokeWidth="3" />
    <circle cx="101" cy="42" r="4" fill={PINK} strokeWidth="3" />
  </>,
  "electrolyte-powder": <>
    <g transform="rotate(-6 64 64)">
      <rect x="36" y="24" width="56" height="82" rx="10" fill={LIME} stroke="none" />
      <path d="M36 40 V34 C36 28 41 24 48 24 H80 C87 24 92 28 92 34 V40 Z" fill={GREEN} stroke="none" />
      <path d="M36 40 H92" strokeWidth="3" />
      <rect x="36" y="24" width="56" height="82" rx="10" fill="none" />
      <path d="M46 31v3M54 31v3M64 31v3M74 31v3M82 31v3" stroke={LIME} strokeWidth="2.4" />
      <path d="M69 48 L50 72 H62 L56 93 L82 66 H69 Z" fill={GOLD} strokeWidth="3.6" />
      <path d="M44 86 C44 83 46 81 48 80" stroke={CREAM} strokeWidth="2.4" />
    </g>
    <circle cx="102" cy="48" r="4" fill={GOLD} strokeWidth="3.5" />
    <circle cx="27" cy="72" r="3.5" fill={PINK} strokeWidth="3" />
  </>,
  "poultry-vitamins": <>
    <path d="M28 50 C25 55 21 59 21 63 A7 7 0 0 0 35 63 C35 59 31 55 28 50 Z" fill={PINK} strokeWidth="3.5" />
    <rect x="35" y="50" width="54" height="55" rx="16" fill={GOLD} />
    <path d="M42 65 C43 61 46 59 50 59" stroke={CREAM} strokeWidth="2.8" />
    <rect x="38" y="36" width="48" height="19" rx="7" fill={GREEN} />
    <path d="M46 42v6M55 42v6M64 42v6M73 42v6" stroke={LIME} strokeWidth="2.4" />
    <circle cx="62" cy="77" r="16" fill={CREAM} strokeWidth="3.5" />
    <circle cx="62" cy="78" r="10" fill={GOLD} strokeWidth="3" />
    <path d="M56 69 C55 65 60 64 61 67 C62 63 67 64 66 68" fill={PINK} strokeWidth="2.3" />
    <circle cx="58.5" cy="77" r="1.4" fill={INK} stroke="none" />
    <circle cx="65.5" cy="77" r="1.4" fill={INK} stroke="none" />
    <path d="M60 80.5 L64 80.5 L62 84 Z" fill={PINK} strokeWidth="1.8" />
    <path d="M102 64 C98 71 91 77 91 85 A11 11 0 0 0 113 85 C113 77 106 71 102 64 Z" fill={GREEN} />
    <path d="M97 85 C97 88 99 90 102 91" stroke={CREAM} strokeWidth="2.4" />
  </>,
  "teat-dip": <>
    <path d="M82 60 H88 C99 60 104 66 104 75 V86 C104 94 99 99 91 99 H82" fill="none" stroke={INK} strokeWidth="10" />
    <path d="M82 60 H88 C99 60 104 66 104 75 V86 C104 94 99 99 91 99 H82" fill="none" stroke={GOLD} strokeWidth="4.4" />
    <rect x="40" y="42" width="48" height="62" rx="14" fill={LIME} />
    <path d="M47 54 C48 50 51 48 55 48" stroke={CREAM} strokeWidth="2.8" />
    <rect x="50" y="28" width="28" height="18" rx="6" fill={GREEN} />
    <path d="M57 34v6M64 34v6M71 34v6" stroke={LIME} strokeWidth="2.4" />
    <circle cx="64" cy="74" r="15" fill={CREAM} strokeWidth="3.5" />
    <path d="M64 63 C60 69 54 74 54 80 A10 10 0 0 0 74 80 C74 74 68 69 64 63 Z" fill={PINK} strokeWidth="3" />
    <path d="M59 80 C59 83 61 85 63 86" stroke={CREAM} strokeWidth="2.2" />
    <path d="M30 39v8M26 43h8" stroke={SAGE} strokeWidth="3" />
  </>,
  "poultry-equipment": <>
    <circle cx="41" cy="23" r="5" fill="none" strokeWidth="3.5" />
    <path d="M41 28 V36" strokeWidth="3.5" />
    <path d="M24 66 C24 50 31 39 41 39 C51 39 58 50 58 66 V73 H24 Z" fill={PINK} />
    <path d="M31 53 C32 48 35 45 39 44" stroke={CREAM} strokeWidth="2.6" />
    <rect x="18" y="68" width="46" height="13" rx="6.5" fill={LIME} />
    <circle cx="89" cy="22" r="5" fill="none" strokeWidth="3.5" />
    <path d="M89 27 V34" strokeWidth="3.5" />
    <rect x="75" y="32" width="28" height="44" rx="10" fill={GOLD} />
    <path d="M80 48 H98" stroke={SAGE} strokeWidth="2.6" />
    <path d="M65 76 H113 L107 94 C105 98 102 99 98 99 H80 C76 99 73 98 71 94 Z" fill={GREEN} />
    <path d="M87 50 V62" stroke={CREAM} strokeWidth="2.4" />
  </>,
};

export function ShopArt({ kind }: { kind: ShopArtKind }) {
  return <svg className={`shop-art shop-art-${kind}`} viewBox="0 0 128 128" aria-hidden="true" focusable="false">
    <path d="M20 64 C14 48 26 32 42 26 C54 14 78 16 92 26 C108 30 118 46 114 62 C116 78 106 94 90 100 C78 110 56 108 42 102 C30 96 16 84 20 64 Z" fill="#ddefd7" />
    <ellipse cx="64" cy="111" rx="33" ry="5.5" fill="#c8e2ba" />
    <g fill="none" stroke={INK} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">{art[kind]}</g>
  </svg>;
}
