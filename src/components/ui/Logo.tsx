import RobotMascot from './RobotMascot'

/**
 * Placeholder pentru logo. Când clubul trimite logo-ul,
 * pune-l în public/logo.svg și înlocuiește conținutul de aici cu:
 *   <img src="/logo.svg" alt="InventicaLab" width={…} height={…} />
 */
export default function Logo({ className }: { className?: string }) {
  return (
    <span className={`group inline-flex items-center gap-2 ${className ?? ''}`}>
      <RobotMascot className="h-10 w-auto shrink-0" />
      <span className="flex flex-col leading-none">
        <span className="font-display text-lg font-semibold tracking-[0.18em] text-white">
          INVENTICA
        </span>
        <span className="mt-1 flex items-center gap-1 font-display text-xs font-medium tracking-[0.35em] text-lilac">
          <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-lilac" />
          LAB
          <span aria-hidden className="h-px w-6 bg-lilac" />
          <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-lilac" />
        </span>
      </span>
    </span>
  )
}
