import {motion} from 'framer-motion'
import Navbar from './Navbar'

const Media = () => {
  return (
    <>
      <motion.div 
    initial={{opacity:0, y:50}}
        whileInView={{opacity:1, y:0}}
        transition={{duration:0.6}}>
      <div className="media">
        <Navbar />
         <section className='container support'>
            <h className='volunteer text-white font-bold'>Press</h><br/>
            <h className='volunteer text-white font-bold'>Release</h>
          </section>
          <div className='vtext'>
            <p>Talents</p>
          </div>
      </div>
    </motion.div>
    <section className='media-content'>
      <motion.div
      initial={{opacity:0, x:-40}}
        whileInView={{opacity:1, x:0}}
        transition={{duration:0.6}}>
        <a href='https://www.drumcorpsworld.com/2026/11/uganda-youth-brass-band/'>
        <div className='container'>
        <div className="card" style={{ maxWidth: '18rem' }}>
          <div className="card-body">
            <img src="/images/white3.jpeg" class="card-img" alt="..."/>
            <h className="text-sm font-semibold">Sounds of Brass Radio UK is a big brass radio station in the United Kingdom.</h>
            <p className="card-text ">
              We are deeply honored to announce that Uganda Youth Brass Band is now the official African 
              Youth Band Partner of Sounds of Brass Radio UK, SME Awards Winner 2026.</p>
          </div>
        </div>
      </div>
      </a>
      </motion.div>
      <a href='https://www.drumcorpsworld.com/2026/11/uganda-youth-brass-band/'>
        <div className='container'>
        <div className="card" style={{ maxWidth: '18rem' }}>
          <div className="card-body">
            <img src="/images/img6.JPG" class="card-img" alt="..."/>
            <h className="text-sm font-semibold">Drum Corps World Magazine, USA</h>
            <p className="card-text ">
              UYBB has been featured 2 times in Drum Corps World Magazine, USA</p>
              <p className='card-text'>
                UYBB first featured by the late Steve Vickers, a well known Drum
                 Corps publisher. He gave our story a voice in America. We will always remember him.
              </p>
          </div>
        </div>
      </div>
      </a>
      <motion.div
      initial={{opacity:0, x:-40}}
        whileInView={{opacity:1, x:0}}
        transition={{duration:0.6}}>
        <a href='https://www.drumcorpsworld.com/viewer/default.html?pdf=November-01-2026-v55n13.pdf#article=uganda-youth-brass-band-update&p=38'>
        <div className='container'>
        <div className="card" style={{ maxWidth: '18rem' }}>
          <div className="card-body">
            <img src="/images/trumpet2.jpg" class="card-img" alt="..."/>
            <h className="text-sm font-semibold">Second Edition:.</h>
            <p className="card-text ">
              <span className='text-blue-700'>1 November 2026, Vol 55, No 13</span><br/>
              Our second feature was published by Mr. Gary J Dickelman, 
              who took up the part of the late Mr. Steve Vickers to continue
               with the work of the late Steve Vickers. He kept the light burning and he kept
                believing in UYBB.</p>
          </div>
        </div>
      </div>
      </a>
      </motion.div>
    </section>
    </>
  )
}

export default Media
