import { FaLocationDot } from "react-icons/fa6";
import { MdEmail } from "react-icons/md";
import { MdCall } from "react-icons/md";
import { IoShareSocial } from "react-icons/io5";
import { MdWhatsapp } from "react-icons/md";
import { FaInstagram } from "react-icons/fa6";
import { IoLogoTiktok } from "react-icons/io5";
import { FaFacebookF } from "react-icons/fa";
import { ImYoutube2 } from "react-icons/im";
import Navbar from '../components/Navbar'
import {ReCAPTCHA} from 'react-google-recaptcha'
import { useRef,useState} from 'react'
import {motion} from 'motion/react'
import { TiTick } from "react-icons/ti";
import emailjs from "@emailjs/browser"

const ContactUs = () => {
  const formRef = useRef(null)
  const [showmessage,setShowmessage] = useState(false)
  const [captcha,setCaptcha] = useState(null)
  const latitude =0.412796
  const longitude =32.549595

  const openMaps = () => {
      window.open(
        `https://www.google.com/maps?q=${latitude},${longitude}`
      )
      
  }
  const handleSubmit = (e) => {
    const me = document.getElementById("form-text")
    e.preventDefault();
    if (!e.currentTarget.form?.checkValidity()) {
      me.style.display = "block"
    }else {
      emailjs.sendForm(
        "service_alpy6v5",
        "template_55q0sg7",
        formRef.current,
        {
          publicKey: "6n4ZLFJtLRyo9b7Zd"
        }
      )
      me.style.display = "none"
    setShowmessage(true);
    e.currentTarget.form?.reset()
    }
  }

  return (
   <motion.div
      initial={{opacity:0, y:50}}
      whileInView={{opacity:1, y:0}}
      transition={{duration:0.6}}>
    <div className="contactus">
    <Navbar/>
     <section className="aboutus">
      <div className="container">
        <h1 className="">Let's talk</h1>
        <h2 className="text-white">Connect With Us <span className="text-red-300">Lets Make <br/>a Change</span></h2>
        <h3 className="text-white">Reach out to us through any of our channel. We're always here to<br/>
        answer your questions, hear your ideas, and work together to <br/>
        change childrens lives and skills through your <span className="text-red-500 font-semibold">Donate ❤️</span></h3>
          <div className="cards">
          <div className="card loc">
            <div  className="icon-circle location">
              <FaLocationDot size={35} color="red"/>
            </div>
            <h className='font-bold text-lg'>Our Location</h>
            <p className="font-normal text-sm">Based in Namalere, Kagoma, Wakiso District, Uganda</p>
            <button className="btn-location theme-primary" type="button" onClick={openMaps}>Our Location </button>
          </div>
          <div className="card em">
            <div className="icon-circle email">
              <MdEmail size={35} color="blue"/>
            </div>
            <h className='font-bold text-lg'>Email Us</h>
            <p className="font-normal text-sm">send us an email and we'll get back to you in 24 hours</p>
            <a href="mailto:ugandayouthbrassband@gmail.com">
              <button className="btn-email theme-primary" type="button">
              <MdEmail size={20} color="white"/>
              Send Email </button>
            </a>
          </div>
          <div className="card ca">
            <div className="icon-circle call">
              <MdCall size={35} color="green"/>
            </div>
            <h className='font-bold text-lg'>Phone</h>
            <p className="font-normal text-sm">Available for calls and Whatsapp messages. We're here to help you</p>
            <a href="tel:+256 744999159">
              <button className="btn-call theme-primary" type="button">
              <MdCall size={20} color="green"/>
              + 256 744999159
            </button>
            </a>
            <a href="https://wa.me/27744819226">
              <button className="btn-whatsapp theme-primary" type="button">
              <MdWhatsapp size={20} color="white"/>
              WhatsApp Chat
            </button>
            </a>
          </div>
          <div className="card sha">
            <div className="icon-circle share">
              <IoShareSocial size={35} color="orange"/>
            </div>
            <h className='font-bold text-lg'>Follow Us</h>
            <p className="font-normal text-sm">Stay updated with our latest activities, <br/>stories, and News</p>
            <div className="aboutus-links">
              <a className='icon-b bg-[#C24873]' href="https://instagram.com/ugandayouthbrassband"><FaInstagram size={15} color="white"/></a>
              <a className='icon-b bg-red-500' href="https://tiktok.com/@ugandayouthbrassband"><IoLogoTiktok size={15} color="black"/></a>
              <a className='icon-b bg-blue-700' href="https://www.facebook.com/share/1YohhJc5QY/"><FaFacebookF size={15} color="white"/></a>
              <a className='icon-b bg-orange-600' href="https://www.youtube.com/@UgandaYouthBrassBand"><ImYoutube2 size={15} color="white"/></a>
            </div>
            <a  className="font-light text-xs cursor-pointer underline" href="mailto:ugandayouthbrassband@gmail.com">@ugandayouthbrassband</a>
          </div>
        </div>
        <div className="feedback">
          <section className="aboutus-feedback">
            <div className="container">
              <h className='font-bold text-black text-2xl'>Contact Us</h>
              <p>Let us know your questions, suggestions and concerns by 
                filling out the contact form below.
              </p>
              <form className="form-field" ref={formRef}>
                {showmessage && (
                  <div className="message">
                    <div className="tick"><TiTick size={70} color="#00C853"/></div>
                    <h className="font-bold text-3xl">Feedback</h>
                    <p className="font-medium text-md text-gray-500">Submitted</p>
                    <button type="button" id="feedbtn" onClick={()=> setShowmessage(false)}>cancel</button>
                  </div>
                )}
                <label for="fieldText" class="form-label">Name</label>
                <input type="text" name="user_name"  required class="form-control" id="fieldText" placeholder="Enter your name here"/>
                <label for="fieldText" class="form-label">Email address</label>
                <input type="email" name="user_email" required class="form-control" id="fieldText" placeholder="name@example.com"/>
                <div class=" text-amber-100">
                 We’ll never share your email with anyone else.
                </div>
                <label for="fieldTextarea" class="form-label">Message</label>
                  <textarea class="form-control" name="message" required id="fieldText" rows="3"></textarea>
                  <div className=" text-amber-100 " id="form-text">
                    Please fill your information to submit
                  </div>
                  <ReCAPTCHA sitekey="6LcxaR8uAAAAAHoNjQ7LRJshrTlynxks7TX4t-qW"
                  onChange={(value)=> setCaptcha(value)}/>
                  <button class="btn-solid theme-primary justify-self-start" 
                  type="submit" id="btn-submit" onClick={handleSubmit}>Submit</button>
              </form>
            </div>
          </section>
        </div>
      </div>
    </section>
   </div>
   </motion.div>
  )
}

export default ContactUs
