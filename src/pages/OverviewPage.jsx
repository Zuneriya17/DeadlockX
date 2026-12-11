import FeatureCards from '../components/overview/FeatureCards'
import HeroSection from '../components/overview/HeroSection'
import IntroductionSection from '../components/overview/IntroductionSection'

export default function OverviewPage({ onNavigate }) {
  return (
    <div className="space-y-8">
      <HeroSection onNavigate={onNavigate} />
      <FeatureCards />
      <IntroductionSection />
    </div>
  )
}
