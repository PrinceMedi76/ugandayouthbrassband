import { motion } from 'framer-motion'
import Navbar from './Navbar'
import { Link } from 'react-router-dom'
import {SixteenthNotes} from "lucide-react"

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
                    <h2>Become a Volunteer with <span className='font-light text-red-600'>Uganda Youth Brass Band</span></h2>
                    <section className='joinus-context'>
            <div className='container'>
                <h1>Volunteer With Us</h1>
                <h2>Do you love music? Do you love helping members? Please volunteer with Uganda Youth Brass Band.</h2>
                <p className='font-light text-lg'>
                    You can volunteer to teach, to mentor, to help at practice, to help at performances, to help with instruments, to help with photos and videos, or to help with fundraising.
                </p>
                <p className='font-light text-lg'>
                    You do not need to be a musician to help. You just need a heart to serve.
                </p>
                <p className='font-light text-lg'>
                    Every hour you give can change a life forever. You will help a member who walks a long distance to practice, who comes hungry, who comes with no hope, to stand on a global stage and smile with pride.
                </p>
                <div className='join-head'>
                    <h className="join">How To Volunteer:</h>
                </div>
                <p className='animate-text'>
                    Please contact us on WhatsApp, Email, or on our Social Media. Tell us how you want to help, and where you are.
                </p>
            </div>
          </section>
                    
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
                            <h className='text-3xl font-bold text-red-500 '>120+</h>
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
            <section className='give'>
                    <div className='give-context'>
                        <h className="text-3xl text-[#06488c] font-semibold flex gap-5 mb-15">
                            <SixteenthNotes size={35}/>Give An Instrument A New Life In Uganda</h>
                        <ol className='pl-20'>
                            <li className='mb-10'>
                            If you have any instrument in your closet, basement, or you no longer use, please we can give it a life in Uganda at Uganda Youth Brass Band. Please help a member to achieve goals and keep the music playing.
                        </li>
                        <li>
                            Your old instrument can become a new future for a member in Uganda.
                        </li>
                        <li>
                            Imagine it: The trumpet you no longer play could be the reason a member in Uganda stays in school. The trombone in your closet could be the reason a member finds hope again. One instrument can change one life forever.
                        </li>
                        <li>
                            Please, do not let your instrument sleep in silence. Let it sing again in Uganda. Let it give hope. Let it keep the music playing.
                        </li>
                        <li>
                            We welcome trumpets, trombones, euphoniums, tenor horns, Baltons, saxophones, Tubas, Sousaphones and any brass instrument in good condition.
                        </li>
                        </ol>
                    </div>
                </section>  
            <div className='volunteer-footer-img'>
                    <img src="/images/img11.jpg" alt="volunteer-footer"/>
                </div>
        </motion.div>
        
    </>
  )
}

export default VolunterWithUs
