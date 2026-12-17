import HelloCard from '@/components/hello-card'
import Intro from '@/components/intro'
import MapCard from '@/components/map-card'
import SkillsCard from '@/components/skills-card'
import TimeCard from '@/components/time-card'
import TunnelCard from '@/components/tunnel-card'

export default function DashboardPage() {
  return (
    <>
      <Intro />
      <div className="dash">
        <div className="dash-top">
          <HelloCard />
          <TimeCard />
          <SkillsCard />
        </div>
        <div className="dash-bottom">
          <TunnelCard />
          <MapCard linked />
        </div>
      </div>
    </>
  )
}
