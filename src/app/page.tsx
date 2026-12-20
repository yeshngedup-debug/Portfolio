import Background from '@/components/background'
import HelloCard from '@/components/hello-card'
import LatestCode from '@/components/latest-code'
import Results from '@/components/results'
import Services from '@/components/services'
import StartCard from '@/components/start-card'
import WorkSection from '@/components/work-section'

/** In the order a visitor asks: who are you, what have you made, what do you do, how do I reach you. */
export default function DashboardPage() {
  return (
    <div className="home">
      <HelloCard />
      <WorkSection />
      <Services />
      <Results />
      <Background />
      <LatestCode />
      <StartCard />
    </div>
  )
}
