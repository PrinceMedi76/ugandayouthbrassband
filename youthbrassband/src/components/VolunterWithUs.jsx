import { motion } from 'framer-motion'
import Navbar from './Navbar'

const VolunterWithUs = () => {
  return (
    <>
        <motion.div 
    initial={{opacity:0, y:50}}
        whileInView={{opacity:1, y:0}}
        transition={{duration:0.6}}>
      <div className="supportus">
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
                <button type="button" className='volunteer-btn'>Volunteer</button>
                </div>
                <section>
                    <div>
                        <div>
                            <p>Join volunteers from 10+ countries around the world</p>
                        </div>
                        <div>
                            <div>
                                <h>Fill the Form and Become a Volunteer</h>
                                <h>Complete the Form</h>
                            </div>
                            <div>
                                <p>The Uganda Youth Brass Band dedication to these children is truly inspiring. Their efforts create a lasting impact on the lives of these youngsters.</p>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </motion.div>
    </>
  )
}

export default VolunterWithUs
