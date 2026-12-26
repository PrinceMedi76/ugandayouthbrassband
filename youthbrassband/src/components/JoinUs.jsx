import { useState,useRef } from 'react'
import Navbar from './Navbar'
import { motion } from 'framer-motion'
import emailjs from '@emailjs/browser'
import { TiTick } from "react-icons/ti";

const JoinUs = () => {
  const [showmessage,setShowmessage] = useState(false) 
  const formRef = useRef(null)

  const handleSubmit = (e) => {
    const me = document.getElementById("form-text")
    e.preventDefault();
    if (!e.currentTarget.form?.checkValidity()) {
      me.style.display = "block"
    }else {
      emailjs.sendForm(
        "service_alpy6v5",
        "template_46a63r7",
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
    <>
    <motion.div 
    initial={{opacity:0, y:50}}
        whileInView={{opacity:1, y:0}}
        transition={{duration:0.6}}>
      <div className="joinus">
        <Navbar />
         <section className='container support'>
            <h1 className='volunteer '>Join Us, Be Part Of The Team</h1>
            <h1 className='volunteer'>Uganda Youth Brass Band</h1>
          </section>
          <div className='vtext'>
            <p>Compassion</p>
          </div>
      </div>
    </motion.div>
    <section className='joinus2'>
        <div className='container'>
          <section className='joinus-context'>
            <div className='container'>
              <h1>Join Uganda Youth Brass Band</h1>
              <h2>Do you want to learn brass band music? Do you want to belong, to grow, and to become a leader? Please join us.</h2>
              <p className='text-gray-500 text-3xl font-medium'>We welcome new members.</p>
              <p className='font-light text-lg'>Here you will learn trumpet, trombone, euphonium, tenor horn, Balton, and saxophone, with discipline, love, and hard work, with no time to relax. You will also learn discipline, life skills, leadership, integrity, excellence, unity, respect, and service.</p>
              <p className='font-light text-lg'>You do not need your own instrument to join. You do not need experience. You just need a heart to learn and to stay committed.
                <br/>Come and practice with us. Come and be part of a movement of 102+ members, recognized in the USA and UK.
              </p>
              <div className='join-head'>
                <h className="join">How To Join</h>
              </div>
              <p className='animate-text'>Please visit our ground in Namalere, or contact us on
                  WhatsApp, Email, or on our Social Media or fill out the online form.👇</p>
            </div>
          </section>
            <div className='joinus-header'>
                <p>Join volunteers from 10+ countries around the world</p>
            </div>
            <p className='raise'>We Raise Talents, Building Futures and Community Development. In Unity We Stand.</p>
                <div className='joinus-content'>
                    <div className="flex-3 text-start">
                        <h className="font-normal leading-10">Fill the Form and Become a Volunteer</h>
                        <p className="font-bold text-4xl leading-10">Complete</p>
                        <p className="font-light text-red-600 leading-10">the form</p>
                    </div>
                    <div className="flex-4 text-start font-normal">
                        <p>The Uganda Youth Brass Band dedication to these children is truly inspiring. Their efforts create a lasting impact on the lives of these youngsters.</p>
                    </div>
                </div>
                <div className="feedback">
          <section className="aboutus-feedback">
            <div className="container">
              <h className='font-bold text-black text-2xl'>Contact Us</h>
              <p>Let us know your questions, suggestions and concerns by 
                filling out the contact form below.
              </p>
              <form  className="form-field" ref={formRef}>
                {showmessage && (
                                  <div className="message">
                                    <div className="tick"><TiTick size={70} color="#00C853"/></div>
                                    <h className="font-bold text-3xl">Information</h>
                                    <p className="font-medium text-md text-gray-500">Submitted</p>
                                    <button type="button" id="feedbtn" onClick={()=> setShowmessage(false)}>cancel</button>
                                  </div>
                                )}
                <div className="names flex gap-10">
                    <div className="w-115">
                        <label for="fieldText" class="form-label">First Name</label>
                <input type="text" name='first_name' required class="form-control" id="fieldText"
                 placeholder="Enter your name here"/>
                    </div>
                    <div className="w-120">
                        <label for="fieldText" class="form-label">Last Name</label>
                <input type="text" name='last_name' required class="form-control" id="fieldText"
                 placeholder="Enter your name here"/>
                    </div>
                </div>
                <label for="fieldText" class="form-label">Phone Number</label>
                <input type="tel" name='phone_number' required class="form-control" id="fieldText"
                 placeholder="Enter your phone number here"/>
                <label for="fieldText" class="form-label">Email address</label>
                <input type="email" required name='email_address' class="form-control" id="fieldText"
                 placeholder="name@example.com"/>
                 <label for="fieldText" class="form-label">Address</label>
                <input type="text" required name='address' class="form-control" id="fieldText"
                 placeholder="Enter your address here"/>
                 <label for="fieldText" class="form-label">Street Address</label>
                <input type="text" required name='street_address' class="form-control" id="fieldText"
                 placeholder="Enter your street address here"/>
                <div className="names flex gap-10">
                    <div className="w-115">
                        <label for="fieldText" class="form-label">City</label>
                <input type="text" required name='city' class="form-control" id="fieldText"
                 placeholder="Enter your city here"/>
                    </div>
                    <div className="w-120">
                        <label for="fieldText" class="form-label">State/Province</label>
                <input type="text" required name='state_province' class="form-control" id="fieldText"
                 placeholder="Enter your state/province here"/>
                    </div>
                </div>
                  <div class="form-text text-amber-100" id='form-text'>
                    Please fill all form information
                  </div>
                  <button onClick={handleSubmit} class="btn-solid theme-primary justify-self-start" type="submit" id="btn-submit">Submit</button>
              </form>
            </div>
          </section>
        </div>
        </div>
    </section>
    
    </>
  )
}

export default JoinUs
