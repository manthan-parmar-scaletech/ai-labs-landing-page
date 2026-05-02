import { useTheme } from './hooks/useTheme'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Hero from './sections/Hero'
import Problem from './sections/Problem'
import Solution from './sections/Solution'
import Benefits from './sections/Benefits'
import Features from './sections/Features'
import HowItWorks from './sections/HowItWorks'
import UseCases from './sections/UseCases'
import Pricing from './sections/Pricing'
import FAQ from './sections/FAQ'
import FinalCTA from './sections/FinalCTA'

export default function App() {
  const themeProps = useTheme()

  return (
    <div className="min-h-screen bg-background text-text overflow-x-hidden">
      <Navbar {...themeProps} />
      <main>
        <Hero />
        <Problem />
        <Solution />
        <Benefits />
        <Features />
        <HowItWorks />
        <UseCases />
<Pricing />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  )
}
