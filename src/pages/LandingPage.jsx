import Navbar from '../components/Navbar'
import HeroSection from '../components/HeroSection'
import FeaturesSection from '../components/FeaturesSection'
import HowItWorksSection from '../components/HowItWorksSection'
import ImpactSection from '../components/ImpactSection'
import CtaSection from '../components/CtaSection'
import Footer from '../components/Footer'

function LandingPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar />
      <main>
        <HeroSection />
        <FeaturesSection />
        <HowItWorksSection />
        <ImpactSection />
        <CtaSection />
      </main>
      <Footer />
    </div>
  )
}

export default LandingPage
