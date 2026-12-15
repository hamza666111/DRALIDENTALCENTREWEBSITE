/**
 * Simple line drawings for the "What brings you in?" concerns on the Services page,
 * in the same style as ToothIllustration. Decorative: each card's heading names the concern.
 */

const BLUE = '#0788B8'
const GUM = '#F6C9C6'
const GUM_SORE = '#EE9B93'
const PAIN = '#E0614B'
const line = { stroke: BLUE, strokeWidth: 1.6, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const, vectorEffect: 'non-scaling-stroke' as const }

/** Upper front tooth, 26 × 38 units, gum edge at the top. */
const INCISOR = 'M5 0h14c4 0 5 4 5.5 7l1.5 24c0 5-3 7-7 7H6c-4 0-7-2-7-7L.5 7C1 4 2 0 5 0z'
/** Upper front tooth with its lower corner broken away. */
const INCISOR_CHIPPED = 'M5 0h14c4 0 5 4 5.5 7l1 17-4 2-2-1.5-2.5 5 1 4.5-.5 4H6c-4 0-7-2-7-7L.5 7C1 4 2 0 5 0z'
/** Back tooth with roots, from ToothIllustration (66 × 66 units, centred on 60, 59). */
const MOLAR = 'M42 26c-9 0-15 7-15 16 0 10 5 15 7 25 1.5 9 3.5 25 9 25 5.5 0 5-18 17-18s11.5 18 17 18c5.5 0 7.5-16 9-25 2-10 7-15 7-25 0-9-6-16-15-16-6 0-9 3.5-18 3.5S48 26 42 26z'

function Incisor({ x, y, s = 1, r = 0, fill = '#fff', d = INCISOR, dashed = false }: { x: number; y: number; s?: number; r?: number; fill?: string; d?: string; dashed?: boolean }) {
  return (
    <path
      d={d}
      transform={`translate(${x} ${y}) scale(${s}) rotate(${r} 12.5 19)`}
      className={dashed ? 'ci-dash' : undefined}
      fill={dashed ? 'none' : fill}
      {...line}
      {...(dashed ? { strokeDasharray: '4 4', opacity: 0.6 } : {})}
    />
  )
}

const Gum = ({ y = 12, h = 24, fill = GUM }: { y?: number; h?: number; fill?: string }) => <rect x="6" y={y} width="148" height={h} rx="12" fill={fill} />

/** Short jagged "pain" mark. */
const Zap = ({ x, y, flip = false }: { x: number; y: number; flip?: boolean }) => (
  <path className="ci-zap" d="M0 0l7 4-5 3 7 5" transform={`translate(${x} ${y}) scale(${flip ? -1 : 1} 1)`} fill="none" stroke={PAIN} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
)

const Sparkle = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <path className="ci-sparkle" d="M0-7l1.8 5.2L7 0 1.8 1.8 0 7-1.8 1.8-7 0-1.8-1.8z" transform={`translate(${x} ${y}) scale(${s})`} fill={BLUE} />
)

const Drop = ({ x, y }: { x: number; y: number }) => (
  <path className="ci-drip" d="M0 0c2 3 3.5 5 3.5 6.8a3.5 3.5 0 0 1-7 0C-3.5 5-2 3 0 0z" transform={`translate(${x} ${y})`} fill="#D84B3F" />
)

const drawings: Record<string, React.ReactNode> = {
  // A back tooth with a dark cavity, and pain around it.
  toothache: (
    <>
      <path d={MOLAR} transform="translate(80 60) scale(.95) translate(-60 -59)" fill="#fff" {...line} />
      <path d="M86 36c3-2 8-1 9 3 1 4-3 7-7 7-3 0-5-2-5-4s1-4 3-6z" fill="#6B4F3A" />
      <Zap x={36} y={38} />
      <Zap x={30} y={58} />
      <Zap x={124} y={38} flip />
      <Zap x={130} y={58} flip />
    </>
  ),
  // Two back teeth and a tilted wisdom tooth trapped under the gum, pressing on its neighbour.
  'wisdom-tooth': (
    <>
      <rect x="6" y="50" width="148" height="64" rx="10" fill="#F5ECE1" />
      <path d={MOLAR} transform="translate(0 12) scale(.62)" fill="#fff" {...line} />
      <path d={MOLAR} transform="translate(41 12) scale(.62)" fill="#fff" {...line} />
      <path d={MOLAR} transform="translate(124 80) rotate(-55) translate(-37 -36.5) scale(.62)" fill="#fff" {...line} />
      <rect x="6" y="42" width="148" height="10" rx="5" fill={GUM_SORE} opacity=".85" />
      <path className="ci-pulse" d="M101 60q4 4 2 10M106 56q6 6 3 15" fill="none" stroke={PAIN} strokeWidth="2" strokeLinecap="round" />
    </>
  ),
  // A front tooth with its corner broken off and a crack line, beside healthy neighbours.
  'broken-tooth': (
    <>
      <Gum y={10} h={26} />
      <Incisor x={20} y={24} s={1.35} />
      <Incisor x={106} y={24} s={1.35} />
      <Incisor x={58} y={20} s={1.7} d={INCISOR_CHIPPED} />
      <path d="M72 28l3 11-3 8 3 10" fill="none" stroke={BLUE} strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
      <path className="ci-fall" d="M0 0l6 1.5 1.5 6-5.5 2.5-4-4z" transform="translate(104 94) rotate(18)" fill="#fff" {...line} />
    </>
  ),
  // Red, swollen gums with drops of blood between the teeth.
  gums: (
    <>
      <Gum y={8} h={30} fill={GUM_SORE} />
      <Incisor x={28} y={30} s={1.35} />
      <Incisor x={65} y={30} s={1.35} />
      <Incisor x={102} y={30} s={1.35} />
      <Drop x={64} y={38} />
      <Drop x={101} y={40} />
      <Drop x={138} y={36} />
    </>
  ),
  // Yellowed front teeth with brown patches near the gum.
  stains: (
    <>
      <Gum y={10} h={26} />
      <Incisor x={28} y={24} s={1.35} fill="#F3E2AC" />
      <Incisor x={65} y={24} s={1.35} fill="#F3E2AC" />
      <Incisor x={102} y={24} s={1.35} fill="#F3E2AC" />
      <g className="ci-stain" fill="#A8773F" opacity=".55">
        <ellipse cx="45" cy="34" rx="9" ry="4" />
        <ellipse cx="82" cy="35" rx="10" ry="4.5" />
        <ellipse cx="119" cy="34" rx="8" ry="4" />
        <ellipse cx="76" cy="62" rx="5" ry="3" />
        <ellipse cx="42" cy="58" rx="4" ry="2.5" />
      </g>
    </>
  ),
  // Crowded, rotated teeth with a gap.
  alignment: (
    <>
      <Gum y={12} h={26} />
      <Incisor x={12} y={30} s={1.05} r={-8} />
      <Incisor x={36} y={34} s={1.05} r={12} />
      <Incisor x={58} y={28} s={1.05} r={-6} />
      <Incisor x={100} y={31} s={1.05} r={6} />
      <Incisor x={124} y={36} s={1.05} r={-12} />
      <path className="ci-pulse" d="M88 92h12M91 89l-3 3 3 3M97 89l3 3-3 3" fill="none" stroke={BLUE} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  // A row of teeth with one missing, shown as a dashed outline.
  missing: (
    <>
      <Gum y={12} h={26} />
      <Incisor x={18} y={30} s={1.05} />
      <Incisor x={47} y={30} s={1.05} />
      <Incisor x={76} y={30} s={1.05} dashed />
      <Incisor x={105} y={30} s={1.05} />
      <Incisor x={134} y={30} s={0.8} />
    </>
  ),
  // A bright smile with a small gem and sparkles.
  smile: (
    <>
      <path d="M22 44C50 36 110 36 138 44 124 96 36 96 22 44z" fill="#EFA3A0" />
      <path d="M32 50C60 45 100 45 128 50 114 82 46 82 32 50z" fill="#fff" {...line} />
      <path d="M36 62c26 6 62 6 88 0M50 47.5v15M64 46.5v17M80 46v18M96 46.5v17M110 47.5v15" fill="none" stroke={BLUE} strokeWidth="1.1" strokeLinecap="round" opacity=".7" />
      <path className="ci-sparkle" d="M72 52l3-3 3 3-3 4z" fill="#8FDBF5" stroke={BLUE} strokeWidth="1" strokeLinejoin="round" />
      <Sparkle x={140} y={24} />
      <Sparkle x={22} y={26} s={0.7} />
      <Sparkle x={128} y={92} s={0.6} />
    </>
  ),
}

export default function ConcernIllustration({ concern, className = '' }: { concern: string; className?: string }) {
  const drawing = drawings[concern]
  if (!drawing) return null
  return (
    <svg viewBox="0 0 160 120" className={className} fill="none" aria-hidden focusable="false">
      {drawing}
    </svg>
  )
}
