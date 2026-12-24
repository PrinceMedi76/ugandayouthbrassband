import Navbar from "../components/Navbar"
import {motion} from "motion/react"
import {Link} from "react-router-dom"
import { IoIosSchool } from "react-icons/io";
import { MdSpaceDashboard } from "react-icons/md";
import { FaBusAlt } from "react-icons/fa";
import { GiTrumpet } from "react-icons/gi";
import { FaPhoneAlt } from "react-icons/fa";
import { FaWhatsappSquare } from "react-icons/fa";
import { MdEmail } from "react-icons/md";


const SupportUs = () => {
  return (
    <div>
      <motion.div 
    initial={{opacity:0, y:50}}
        whileInView={{opacity:1, y:0}}
        transition={{duration:0.6}}>
      <div className="supportus">
        <Navbar />
         <section className='container support'>
            <h1>Support Us</h1>
            <h1>We need Your Support</h1>
          </section>
          <div className='home-btns'>
              <Link to='/supportus'>
                <button type="button" className='home-btn' id="btn-donate">Donate Now 🤍</button>
              </Link>
              <Link to='/contactus'>
                <button type="button" className='home-btn' id="btn-involve">Contact Us</button>
              </Link>
          </div>
      </div>
    </motion.div>
    <motion.div
    initial={{opacity:0, y:50}}
        whileInView={{opacity:1, y:0}}
        transition={{duration:0.6}}>
      <section className="support2">
        <div>
          <div className="top-support">
            <div className="flex-3 top-head">
              <h1> ----- STAND WITH OUR MEMBERS -----</h1>
              <h2>Every Member Deserves a chance</h2>
              <p>
                Our members walk long distances to practice. Some come without shoes.
                Some come hungry. Some come from homes where there is no hope. But when they hold an instrument, their eyes light up.
              </p>
              <p className="top-side">
                Every donation, every instrument, every prayer, every share, matters. You are not just giving an instrument. You are giving a future.
              </p>
            </div>
            <div className="flex-2">
              <img src="/images/whitetraining.jpeg" alt="" className="w-110 h-90 rounded-xl" />
            </div>
          </div>


          <div className="wedo">
            <h>You can change that story today.</h>
            <p>"How You Can Help"</p>
          </div>
          <div>
            <div className="contains-inline">
              <div class="card-group man">
                <div class="card">
                  <div class="card-body">
                    <div className="icon-div"><FaBusAlt color="yellow" size={20} className="icon"/></div>
                    <h4 class="card-title fg-success">Transportation Vehicle</h4>
                    <p class="card-text "><small class="small fg-2">Help Them to Practice</small></p>
                    <p class="card-text">Many of our members walk a very long distance to come for practice,
                 and then walk back home late in the evening, tired and sometimes in the dark.
                  We humbly request a transportation vehicle to help them go back home safely
                   after practice. A vehicle will protect them, give them rest, and keep them
                    coming to practice without fear.</p>
                    <img src="/images/van.jpg" alt="..." />
                  </div>
                  
                </div>

                <div class="card">
                  <div class="card-body">
                    <div className="icon-div"><MdSpaceDashboard color="yellow" size={20} className="icon"/></div>
                    <h4 class="card-title fg-success">Our Own Practice Space</h4>
                    <p class="card-text"><small class="small fg-2">Our Own Practice Space</small></p>
                    <p class="card-text">Right now, where we practice, we are renting the space.
                 We do not own it. At any time, we can be told to leave. We humbly request support
                  to own our own space for practice, a safe home where our members can practice,
                   learn, and grow without fear of losing it. A home for UYBB will be a home for
                    hope.</p>
                    <img src="/images/house.jpg" alt="..." />
                  </div>
                  
                </div>

                <div class="card">
                  <div class="card-body">
                    <div className="icon-div"><IoIosSchool color="yellow" size={20} className="icon"/></div>
                    <h4 class="card-title fg-success">School Support</h4>
                    <p class="card-text"><small class="small fg-2">Keep a Child in School</small></p>
                    <p class="card-text">Many of our members love music, but they struggle to stay in school
                 because of school fees, books, and other needs. We humbly request support
                  for school support, so that our members can stay in school, finish their
                   education, and build a better future. Music plus education is a full future.</p>
                   <img src="/images/school2.jpg" alt="..." />
                  </div>
                  
                </div><br/>
              </div>
            </div>
                <section className="down-card">
                  <div className="container sub">
                    <div className="cardh flex-2">
                      <div className="icon-div">
                        <GiTrumpet color="yellow" size={20} className="icon"/>
                      </div>
                      <h className="card-title fg-success font-semibold text-2xl">Donate Instrument</h>
                      <img src="/images/trumpet2.jpg" alt="..." className="w-50 h-50" />
                    </div>
                    <div className="flex-4 text-start">
                      <h className="card-text text-3xl font-semibold">Give Instrument a New Life in Uganda</h>
                    <p class="card-text">
                      If you have any instrument in your closet, basement, or you no longer use, please we can give it a life in Uganda at Uganda Youth Brass Band. Please help a member to achieve goals and keep the music playing.
                    </p>
                    <p class="card-text">
                      Your old instrument can become a new future for a member in Uganda.
                    </p>
                    <p class="card-text">
                      Imagine it: The trumpet you no longer play could be the reason a member in Uganda stays in school. The trombone in your closet could be the reason a member finds hope again. One instrument can change one life forever.
                    </p>
                    <p class="card-text">
                      Please, do not let your instrument sleep in silence. Let it sing again in Uganda. Let it give hope. Let it keep the music playing.
                    </p>
                    <p class="card-text">
                      We welcome trumpets, trombones, euphoniums, tenor horns, Baltons, saxophones, Tubas, Sousaphones and any brass instrument in good condition.
                    </p>
                    </div>
                    
                  </div>
                </section>
          </div>
          <h className="head font" id='motto'>
            Motto: "We Raise Talents, Building Futures and Community Development. In Unity We Stand."
          </h>
          <div className="support-contact">
            <h1>Contact Us To Support:</h1>
            <p>Uganda Youth Brass Band (UYBB)</p>
            <p>P.O. Box 214788 Kampala - Uganda</p>
            <p>Namalere, Wakiso District, Uganda</p>
            <p className="flex gap-2"><FaPhoneAlt color="green" size={22}/>Phone: <a href="tel:+256788446462">+256788446462</a> / <a href="tel:+256744999159">+256744999159</a></p>
            <p className="flex gap-2"><FaWhatsappSquare color="green" size={22}/>WhatsApp: <a href="http://wa.me/256788446462" target="_blank" rel="noopener noreferrer">+256788446462</a></p>
            <p className="flex gap-2"><MdEmail size={22} color="blue"/>Email: <a href="mailto:ugandayouthbrassband@gmail.com">ugandayouthbrassband@gmail.com</a></p>
          </div>
          <div className="support-story">
            <div className="container">
              <h className="font-bold text-md text-[#066277]">Our Story</h><br/>
              <h className=" font-bold text-2xl text-[#066277]">Share Our Story. Spread Hope.</h>
              <p className="leading-6 text-md">
                If you cannort give today, please share, share our story, share our website
                , share our music. You share can reach a donor who can help.
              </p>
              <p className="leading-6">
                If you can help with any of these, you will change lives of children forever. You
                will help a member who eats one meal a day to stand on a global stage and
                smile with pride. You will turn pain into music, and struggle into hope.
              </p>
            </div>
          </div>
        </div>
      </section>
    </motion.div>
    <div className='home-btns' id="supportdown-btn">
              <Link to=''>
                <button type="button" className='home-btn' id="btn-donate">Donate Now 🤍</button>
              </Link>
              <Link to='/contactus'>
                <button type="button" className='home-btn' id="btn-involve">Contact Us</button>
              </Link>
          </div>
    </div>
  )
}

export default SupportUs
