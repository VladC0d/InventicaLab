/**
 * Logo-ul InventicaLab: robotul clubului (de pe inventicalab.ro), într-o variantă cu contur alb pentru fundalul închis,
 * lângă numele scris. Originalul clubului e în public/logo.png.
 */
export default function Logo({ className }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className ?? ''}`}>
      <img
        src="/logo-light-96.webp"
        srcSet="/logo-light-96.webp 1x, /logo-light-192.webp 2x"
        alt=""
        width={40}
        height={48}
        className="h-12 w-auto shrink-0"
      />
      <span className="flex flex-col leading-none">
        <span className="font-display text-lg font-semibold tracking-[0.18em] text-white">INVENTICA</span>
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
