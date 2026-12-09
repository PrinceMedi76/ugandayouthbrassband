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
      <a href='https://www.drumcorpsworld.com/2026/11/uganda-youth-brass-band/'>
        <div className='container'>
        <div className="card" style={{ maxWidth: '18rem' }}>
          <div className="card-body">
            <img src="/images/img6.JPG" class="card-img" alt="..."/>
            <h className="text-sm font-semibold">Sounds of Brass Radio UK is a big brass radio station in the United Kingdom.</h>
            <p className="card-text ">
              We are deeply honored to announce that Uganda Youth Brass Band is now the official African 
              Youth Band Partner of Sounds of Brass Radio UK, SME Awards Winner 2026.</p>
          </div>
        </div>
      </div>
      </a>
      <a href='https://www.drumcorpsworld.com/2026/11/uganda-youth-brass-band/'>
        <div className='container'>
        <div className="card" style={{ maxWidth: '18rem' }}>
          <div className="card-body">
            <img src="/images/img6.JPG" class="card-img" alt="..."/>
            <h className="text-sm font-semibold">Sounds of Brass Radio UK is a big brass radio station in the United Kingdom.</h>
            <p className="card-text ">
              We are deeply honored to announce that Uganda Youth Brass Band is now the official African 
              Youth Band Partner of Sounds of Brass Radio UK, SME Awards Winner 2026.</p>
          </div>
        </div>
      </div>
      </a>
    </section>
    </>
  )
}

export default Media
