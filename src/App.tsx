import Opening from './components/Opening'
import BigNumbers from './components/BigNumbers'
import MapSection from './components/MapSection'
import Rhythm from './components/Rhythm'
import Savings from './components/Savings'
import TravelerProfiles from './components/TravelerProfiles'
import AIInsight from './components/AIInsight'
import Teams from './components/Teams'
import Invitation from './components/Invitation'
import Footer from './components/Footer'
import ShareButton from './components/ShareButton'
import { mockData } from './data'

export default function App() {
  const data = mockData

  return (
    <div className="bg-[#0a1628]">
      <Opening year={data.year} logoUrl={data.company.logoUrl} />
      <BigNumbers bigNumbers={data.bigNumbers} />
      <MapSection routes={data.map.topRoutes} />
      <Rhythm rhythm={data.rhythm} />
      <Savings savings={data.savings} />
      <TravelerProfiles profiles={data.profiles} />
      <AIInsight aiInsight={data.aiInsight} />
      <Teams teams={data.teams} />
      <Invitation cta={data.cta} />
      <Footer year={data.year} logoUrl={data.company.logoUrl} />
      <ShareButton data={data} />
    </div>
  )
}
