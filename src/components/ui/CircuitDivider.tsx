/** Separator decorativ: traseu de circuit cu noduri rotunde. */
export default function CircuitDivider({ className }: { className?: string }) {
  return (
    <div aria-hidden className={`container ${className ?? ''}`}>
      <svg viewBox="0 0 1200 40" preserveAspectRatio="none" className="h-10 w-full" fill="none">
        <g stroke="#A78BFA" strokeOpacity="0.45" strokeWidth="2" strokeLinecap="round">
          <path d="M0 20h360l20-14h140l20 14h120" />
          <path d="M660 20h160l20 14h120l20-14h220" />
          <path d="M500 6v-6M880 34v6" />
        </g>
        <g fill="#0E0B1A" stroke="#A78BFA" strokeWidth="2">
          <circle cx="360" cy="20" r="5" />
          <circle cx="540" cy="20" r="5" />
          <circle cx="660" cy="20" r="6" fill="#7C3AED" />
          <circle cx="840" cy="34" r="4" />
          <circle cx="980" cy="20" r="5" />
        </g>
      </svg>
    </div>
  )
}
