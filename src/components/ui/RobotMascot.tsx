type RobotMascotProps = {
  className?: string
  /** Text alternativ; lasă gol când robotul e pur decorativ. */
  title?: string
}

/**
 * Mascota InventicaLab: un robot mov desenat cu linii albe în stil de circuit.
 * Ochii clipesc, iar antena spiralată se mișcă la hover (vezi styles/index.css).
 * Animațiile se opresc dacă utilizatorul preferă mișcare redusă.
 */
export default function RobotMascot({ className, title }: RobotMascotProps) {
  const decorative = !title
  return (
    <svg
      viewBox="0 0 120 140"
      className={`robot ${className ?? ''}`}
      role={decorative ? undefined : 'img'}
      aria-hidden={decorative || undefined}
      aria-label={title}
      fill="none"
      stroke="#fff"
      strokeWidth={2.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* antena spiralată */}
      <g className="robot-antenna">
        <path d="M60 34V22" />
        <path d="M60 22c-6 0-8-5-5-8s9-1 8 4-6 5-8 2 1-5 3-4" />
      </g>
      {/* cap */}
      <rect x="22" y="34" width="76" height="54" rx="18" fill="#7C3AED" />
      {/* urechi */}
      <path d="M22 56h-8v10h8M98 56h8v10h-8" />
      {/* ochi */}
      <g fill="#fff" stroke="none">
        <circle className="robot-eye" cx="45" cy="58" r="7" />
        <circle className="robot-eye" cx="75" cy="58" r="7" />
      </g>
      {/* gură: traseu de circuit cu noduri */}
      <path d="M44 74h10l4 4h4l4-4h10" />
      <circle cx="42" cy="74" r="2" fill="#fff" />
      <circle cx="78" cy="74" r="2" fill="#fff" />
      {/* gât + corp */}
      <path d="M54 88v6M66 88v6" />
      <rect x="32" y="94" width="56" height="34" rx="12" fill="#7C3AED" />
      {/* trasee pe piept */}
      <path d="M44 104h10l6 6v10M76 104h-8v8h-6" />
      <circle cx="42" cy="104" r="2.5" fill="#fff" />
      <circle cx="78" cy="104" r="2.5" fill="#fff" />
      <circle cx="60" cy="122" r="2.5" fill="#fff" />
      {/* brațe */}
      <path d="M32 104h-8v14M88 104h8v14" />
      <circle cx="24" cy="121" r="3" fill="#fff" />
      <circle cx="96" cy="121" r="3" fill="#fff" />
    </svg>
  )
}
