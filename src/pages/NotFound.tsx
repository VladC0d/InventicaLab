import Seo from '../components/ui/Seo'
import Button from '../components/ui/Button'
import RobotMascot from '../components/ui/RobotMascot'

export default function NotFound() {
  return (
    <>
      <Seo title="Pagină negăsită" path="/404" noindex />
      <section className="container flex flex-col items-center py-20 text-center md:py-28">
        <div className="group w-40 -rotate-12">
          <RobotMascot className="h-auto w-full opacity-90" />
        </div>
        <p className="mt-8 font-display text-6xl font-bold text-lilac">404</p>
        <h1 className="mt-2 text-3xl md:text-4xl">Robotul nostru s-a rătăcit…</h1>
        <p className="mt-4 max-w-md text-lg text-white/75">
          Pagina pe care o cauți nu există sau a fost mutată. Hai să te ducem înapoi pe traseu!
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button to="/">Înapoi acasă</Button>
          <Button to="/contact" variant="outline">
            Contactează-ne
          </Button>
        </div>
      </section>
    </>
  )
}
