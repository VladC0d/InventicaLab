import Seo from '../components/ui/Seo'
import CircuitDivider from '../components/ui/CircuitDivider'
import Hero from '../components/sections/Hero'
import WhyUs from '../components/sections/WhyUs'
import AgeGroupsPreview from '../components/sections/AgeGroupsPreview'
import WroTeaser from '../components/sections/WroTeaser'
import RecentActivity from '../components/sections/RecentActivity'
import PartnersStrip from '../components/sections/PartnersStrip'
import FinalCta from '../components/sections/FinalCta'

export default function Home() {
  return (
    <>
      <Seo title="Acasă" path="/" />
      <Hero />
      <CircuitDivider />
      <WhyUs />
      <AgeGroupsPreview />
      <WroTeaser />
      <RecentActivity />
      <PartnersStrip />
      <FinalCta />
    </>
  )
}
