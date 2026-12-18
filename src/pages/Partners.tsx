import { Handshake, MapPin } from 'lucide-react'
import Seo from '../components/ui/Seo'
import PageHero from '../components/ui/PageHero'
import Section from '../components/ui/Section'
import Card from '../components/ui/Card'
import Reveal from '../components/ui/Reveal'
import Button from '../components/ui/Button'
import Pending from '../components/ui/Pending'
import FinalCta from '../components/sections/FinalCta'
import { collaborators, partnersPage as p, venues, wroSponsors, type Partner } from '../content/partners'

function PartnerCard({ partner, icon: Icon }: { partner: Partner; icon: typeof MapPin }) {
  return (
    <Card>
      {/* [DE COMPLETAT] logo partener, cu acordul lui */}
      <span className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-brand/20 text-lilac">
        <Icon className="h-6 w-6" aria-hidden />
      </span>
      <h3 className="text-xl">{partner.name}</h3>
      <p className="mt-2 text-white/70">
        <Pending value={partner.description} />
      </p>
    </Card>
  )
}

export default function Partners() {
  return (
    <>
      <Seo title="Parteneri & Sponsori" path="/parteneri" description={p.intro} />
      <PageHero eyebrow="Parteneri & Sponsori" title="Împreună aducem robotica la copii" intro={p.intro} />

      <Section id="locuri" eyebrow={p.venues.eyebrow} title={p.venues.title}>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {venues.map((v) => (
            <Reveal as="li" key={v.name} className="h-full">
              <PartnerCard partner={v} icon={MapPin} />
            </Reveal>
          ))}
        </ul>
      </Section>

      <Section id="parteneri" tone="alt" eyebrow={p.collaborators.eyebrow} title={p.collaborators.title}>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {collaborators.map((c) => (
            <Reveal as="li" key={c.name} className="h-full">
              <PartnerCard partner={c} icon={Handshake} />
            </Reveal>
          ))}
        </ul>
      </Section>

      <Section id="sponsori" eyebrow={p.sponsors.eyebrow} title={p.sponsors.title} intro={p.sponsors.intro}>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {wroSponsors.map((name) => (
            <Reveal as="li" key={name} className="h-full">
              <div className="flex h-full items-center gap-3 rounded-2xl border border-white/10 bg-night-700/60 px-5 py-4 font-display font-semibold text-white/90">
                <span aria-hidden className="h-2.5 w-2.5 shrink-0 rounded-full bg-sun" />
                {name}
              </div>
            </Reveal>
          ))}
        </ul>
      </Section>

      <Section id="devino-partener" tone="alt">
        <Reveal>
          <div className="flex flex-col items-start gap-6 rounded-4xl border-2 border-dashed border-sun/40 p-6 md:flex-row md:items-center md:justify-between md:p-10">
            <div className="max-w-2xl">
              <h2 className="text-3xl">{p.becomePartner.title}</h2>
              <p className="mt-3 text-lg text-white/75">{p.becomePartner.text}</p>
            </div>
            <Button to="/contact?program=partener#formular" variant="accent">
              {p.becomePartner.cta}
            </Button>
          </div>
        </Reveal>
      </Section>

      <FinalCta />
    </>
  )
}
