import usePageTitle from '../../hooks/usePageTitle.js'
import RoverHero from '../../sections/RoverHero/RoverHero.jsx'
import MeetCydonia from '../../sections/MeetCydonia/MeetCydonia.jsx'
import Statement from '../../sections/Statement/Statement.jsx'
import Stats from '../../sections/Stats/Stats.jsx'
import About from '../../sections/About/About.jsx'
import Achievements from '../../sections/Achievements/Achievements.jsx'
import Team from '../../sections/Team/Team.jsx'
import Events from '../../sections/Events/Events.jsx'
import Alumni from '../../sections/Alumni/Alumni.jsx'
import Partners from '../../sections/Partners/Partners.jsx'
import News from '../../sections/News/News.jsx'
import Join from '../../sections/Join/Join.jsx'
import Contact from '../../sections/Contact/Contact.jsx'

// The front page, top to bottom. To reorder or remove a section, edit this list.
// The planet scroll story (sections/ScrollStory) is kept in the code but not shown;
// put <ScrollStory /> back here to bring it (and the rover pet) back.
export default function HomePage() {
  usePageTitle(null)

  return (
    <>
      <RoverHero />
      <MeetCydonia />
      <Statement />
      <Stats />
      <About />
      <Achievements />
      <Team />
      <Events />
      <Alumni />
      <Partners />
      <News />
      <Join />
      <Contact />
    </>
  )
}
