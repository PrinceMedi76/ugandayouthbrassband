import { motion } from 'framer-motion'
import Navbar from './Navbar'
import { Link } from 'react-router-dom'

const VolunterWithUs = () => {
  return (
    <>
        <motion.div 
    initial={{opacity:0, y:50}}
        whileInView={{opacity:1, y:0}}
        transition={{duration:0.6}}>
      <div className="volunteerWithUs">
        <Navbar />
         <section className='container support'>
            <h1 className='volunteer '>Uganda Youth Brass Band</h1>
            <h1 className='volunteer'>Become a Volunteer</h1>
          </section>
          <div className='vtext'>
            <p>Compassion</p>
          </div>
      </div>
    </motion.div>
    <motion.div 
    initial={{opacity:0, y:50}}
        whileInView={{opacity:1, y:0}}
        transition={{duration:0.6}}>
            <div className='volunteer2'>
                <div className="container">
                    <h1>Get Involved</h1>
                    <h2>Become a Volunteer with</h2>
                    <h3>Uganda Youth Brass Band</h3>
                <motion.div
                initial={{opacity:0, y:50}}
                whileInView={{opacity:1, y:0}}
                transition={{duration:0.6}}>
                    <p className='text-white text-xl leading-7 font-light'>
                    Thank you for your interest in volunteering with 
                    Uganda Youth Brass Band. We are excited that you're considering joining
                     our mission to bring hope, love, education, and opportunities to
                    vulnerable children in Uganda.
                </p><br/>
                </motion.div>
                <motion.div
                initial={{opacity:0, y:50}}
                whileInView={{opacity:1, y:0}}
                transition={{duration:0.6}}>
                    <p className='text-white text-xl leading-7 font-medium'>
                    Whether you're visiting for a few days or a few weeks,
                     we are committed to making your experience meaningful, safe,
                    and unforgettable. This guide contains everything you need to prepare for your trip.
                </p>
                </motion.div>
                <Link to='/joinus'>
                    <button type="button" className='volunteer-btn'>Volunteer</button>
                </Link>
                </div>
                <div className='flex justify-center'>
                    <div className='volunteer-footer'>
                    <div>
                        <h className='text-3xl font-bold text-red-500 '>182+</h>
                        <p className='text-lg font-light'>Children Helped</p>
                    </div>
                    <div>
                        <h className='text-3xl font-bold text-blue-500 '>10+</h>
                        <p className='text-lg font-light'>Volunteers/ Trainers</p>
                    </div>
                    <div>
                        <h className='text-3xl font-bold text-green-500 '>15+</h>
                        <p className='text-lg font-light'>Programs Supported</p>
                    </div>
                </div>
                </div>
            </div>
            <div className='volunteer-footer-img'>
                    <img src="/images/volunteer-bg.jpg" alt="volunteer-footer"/>
                </div>
        </motion.div>
        
    </>
  )
}

export default VolunterWithUs
