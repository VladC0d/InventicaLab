import Seo from '../components/ui/Seo'
import PageHero from '../components/ui/PageHero'
import Pending from '../components/ui/Pending'
import { privacyPage as p } from '../content/privacy'

export default function Privacy() {
  return (
    <>
      <Seo title="Politică de confidențialitate" path="/confidentialitate" description={p.intro} />
      <PageHero eyebrow="Legal" title="Politică de confidențialitate" intro={p.intro} />

      <section className="py-16 md:py-24">
        <div className="container">
          <div className="max-w-3xl">
            <p className="text-sm text-white/65">
              <Pending value={p.updated} />
            </p>
            {p.sections.map((s, i) => (
              <section key={s.title} aria-labelledby={`gdpr-${i}`} className="mt-10 first:mt-6">
                <h2 id={`gdpr-${i}`} className="text-2xl">
                  {s.title}
                </h2>
                {s.paragraphs?.map((text) => (
                  <p key={text} className="mt-3 text-lg leading-relaxed text-white/80">
                    <Pending value={text} />
                  </p>
                ))}
                {s.items && (
                  <ul className="mt-3 grid list-disc gap-2 pl-6 text-lg leading-relaxed text-white/80 marker:text-lilac">
                    {s.items.map((item) => (
                      <li key={item}>
                        <Pending value={item} />
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
