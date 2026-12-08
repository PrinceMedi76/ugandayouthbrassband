
import Donate from './components/Donate'
import Footer from './components/Footer'
import { Route, Routes}  from 'react-router-dom'
import About from './components/About'
import Home from './components/Home'
import ContactUs from './components/ContactUs'
import NewStories from './components/NewStories'
import Gallery from './components/Gallery'
import AboutD from './components/AboutD'
import SupportUs from './components/SupportUs'
import ScrollToTop from './components/ScrollToTop'
import VolunterWithUs from './components/VolunterWithUs'
import JoinUs from './components/JoinUs'
import Reels from './components/Reels'
import Media from './components/Media'

function App() {
  

  return (

    <>
      <Routes>
        <Route path='/' element={
          <>
            <Donate />
            <Home />
          </>
        } />
        <Route path='/about' element={<About />} />
        <Route path='/contactus' element={<ContactUs />} />
        <Route path='/newstories' element={<NewStories />} />
        <Route path='/gallery' element={<Gallery />} />
        <Route path='/aboutd' element={<AboutD />} />
        <Route path='/supportus' element={<SupportUs />} />
        <Route path='/volunterwithus' element={<VolunterWithUs />} />
        <Route path='/joinus' element={<JoinUs />} />
        <Route path='/reels' element={<Reels />} />
        <Route path='/media' element={<Media />} />
      </Routes>
      <ScrollToTop />
      <Footer />
    </>
  )
}

export default App
