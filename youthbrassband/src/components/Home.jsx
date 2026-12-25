import {motion } from "motion/react"
import { FaHandHoldingMedical } from "react-icons/fa6";
import { IoSchoolSharp } from "react-icons/io5";
import { GiMusicalScore } from "react-icons/gi";
import { GiLovers } from "react-icons/gi";
import CoreValues from "./CoreValues";
import {
  Music2,
  GraduationCap,
  Users,
  HandHeart,
  Handshake,
  Globe,
  ChartNoAxesCombined,
  Star
} from "lucide-react";

const Home = () => {
  const objectives = [
    {
      number: "01",
      title: "Youth Development",
      description: 
      "To provide free, structured brass music education and mentorship to at least 100 vulnerable youth aged 8-25 annually in Wakiso District, fostering discipline, self-esteem, and leadership skills.",
      icon: "🎵"
    },
    {
      number: "02",
      title: "Access to Instruments",
      description: 
      "To acquire, maintain, and equitably distribute musical instruments and training materials to eliminate cost barriers that prevent youth participation in brass music.",
      icon: "🎺"
    },
    {
      number: "03",
      title: "Academic and Character Excellence",
      description: 
      "To promote academic performance and positive social values by requiring participating youth to maintain school attendance and uphold the Band's Code of Conduct.",
      icon: "✨"
    },
    {
      number: "04",
      title: "Community Engagement",
      description: 
      "To perform at community events, schools, churches, and national functions to showcase youth talent, promote cultural heritage, and advocate for youth empowerment.",
      icon: "🎵"
    },
    {
      number: "05",
      title: "Instrument Training Pipeline",
      description: 
      "To train and certify 15 youth annually as junior instructors and instrument technicians to ensure sustainability and peer-to-peer learning within the Band",
      icon: "🎼"
    },
    {
      number: "06",
      title: "Partnerships and Resource Mobilization",
      description: 
      "To establish strategic partnerships with local government, schools, NGOs, and international donors to secure sustainable funding, instruments, and technical support for the Band's programs.",
      icon: "💫"
    },
    {
      number: "07",
      title: "Public Awareness",
      description: 
      "To raise public awareness on the role of music in crime prevention, education, and youth development through media, outreach, and advocacy.",
      icon: "🎯"
    },
  ]

  const aims = [
    {
      icon : Music2,
      title:"Inspire",
      description:
      "To raise talents and to build futures for vulnerable youth in Wakiso District through brass band music."
    },
    {
      icon : GraduationCap,
      title:"Teach",
      description:
      "To give every youth a chance to learn music, no matter their background, by removing the cost barrier of instruments."
    },
    {
      icon : Users,
      title:"Grow",
      description:
      "To help our members grow in discipline, self-esteem, leadership, academic performance, and good character."
    },
    {
      icon : HandHeart,
      title:"Connect",
      description:
      "To develop our community through music, and to showcase our youth talent at community events, schools, churches, and national functions, and to promote our cultural heritage."
    },
    {
      icon : Handshake,
      title:"Partner",
      description:
      " To raise a new generation of junior instructors and instrument technicians from within our own members, so UYBB can grow and sustain itself."
    },
    {
      icon : Globe,
      title:"Empower",
      description:
      "To build strong partnerships with local government, schools, NGOs, and international donors and friends, to secure instruments, funding, and technical support for our programs."
    },
    {
      icon : ChartNoAxesCombined,
      title:"Develop",
      description:
      "To show Uganda and the world the power of music in crime prevention, education, and youth development, and to put our members on the international stage, on the global stage."
    },
    {
      icon : Star,
      title:"Build a Better Future",
      description:
      "To give hope to members from poor backgrounds, from families with no hope. To give them a place where they are loved, where they are seen, and where they matter."
    },
  ]


  return (
      <div className="home text-white">
          <motion.div 
            initial={{opacity:0, y:90}}
            whileInView={{opacity:1, y:0}}
            transition={{duration:0.4}}>
        <div className="container vision">
            <div className="flex-3">
              <h1>Uganda Youth Brass Band is a community Based Organization - CBO - Wakiso District</h1><br/>
              <h className='text-2xl fw-bold font-bold'>Our Vision</h>
              <p className=' font-normal text-lg'>A transformed Uganda where disadvantaged youth realize their full potential, lead with integrity and contribute to national
                 development through disciplined Brass music education and community service.</p><br/>
              <h className='text-2xl fw-bold font-bold'>Our Mission</h> 
              <p className='text-lg fw-nomal'>To empower vulnerable youth aged 8 - 25 in Wakiso District and beyond by providing free, structured brass music education, mentorship and performance opportunities that foster discipline, self-worth, academic excellence and civic responsibility
                 thereby reducing youth idleness and building future community leaders.</p>
            </div>
            <div className="flex-2 photo">
              <img src="/images/logo.jpg" className="img-thumbnail h-90 w-90" alt="..."></img>
            </div>
        </div>
      </motion.div>
      <motion.div
          initial={{opacity:0, y:90}}
          whileInView={{opacity:1, y:0}}
          transition={{duration:0.4}}>
            <section className="aims-section">
      <div className="aims-decoration aims-top"></div>
      <div className="aims-decoration aims-bottom"></div>
      <div className="aims-container">
        <div className="aims-heading">
          <span className="aims-label">OUR AIMS</span>
          <h2>Our Aims</h2>
          <p>
            To nurture talent, inspire music, and build
            a stronger community through music education.
          </p>
          <div className="heading-line"></div>
        </div>
        <div className="aims-grid">
          {aims.map((aim, index) => {
            const Icon = aim.icon;
            return (
              <div className="aim-card" key={index}>
                <div className="aim-icon">
                  <Icon size={38} strokeWidth={2.2} />
                </div>
                <h3>{aim.title}</h3>
                <p>{aim.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
      </motion.div>
      <motion.div
      initial={{opacity:0, x:90}}
          whileInView={{opacity:1, x:0}}
          transition={{duration:0.4}}>
        <CoreValues />
      </motion.div>
        <motion.div 
    initial={{opacity:0, x:70}}
      whileInView={{opacity:1, x:0}}
      transition={{duration:0.6}}>
        <div className='container'>
          <div className='home-images'>
            <div className="home1">
              <img src="/images/img3.jpg" className="img-thumbnail h-110 w-110" alt="..."></img>
            </div>
            <div className='home2 text-2xl leading-7'>
              <h1 className='pra'>Practices</h1>
              <p className='font-normal text-2xl leading-8'>Practices with our children that have got experience in different instruments.</p><br/>
              <p className="font-normal leading-8 text-2xl">Children are free to learn any instrument depending on their love for it and passion.</p>
            </div>
          </div>
        </div>
      </motion.div>
      <motion.div 
      initial={{opacity:0, y:50}}
      whileInView={{opacity:1, y:0}}
      transition={{duration:0.6}}>
        <div className="side">
          <div className="side1 text-start w-90 ">
            <h1>We work across Uganda to save children's lives, defeat poverty,
               and achieve social justice.</h1><br/>
            <p className="font-normal text-xl leading-8"> Uganda Youth Brass Band is dedicated to empowering vulnerable children in Uganda by providing a safe haven, holistic education, and the tools they need to reach their 
              full potential. We believe every child deserves the opportunity to thrive, 
              and through our programs, we aim to break the cycle of poverty, 
              neglect, and abuse.</p><br/>
            <p className="font-normal text-xl leading-7">Uganda Youth Brass Band offers a comprehensive approach to child welfare,
               addressing not just basic needs but also fostering long-term growth.</p>
          </div>
          <div className="lives text-5xl w-90 h-90">
            <p className="text-red-600">Changing Children lives through Music</p>
          </div>
        </div>
      </motion.div>
      <motion.div
      initial={{opacity:0, y:90}}
      whileInView={{opacity:1, y:0}}
      transition={{duration:0.6}}>
        <div className="donations">
          <h1>Donations.</h1>
          <div className="flex gap-10  ">
            <img src="/images/don1.jpg" alt=".." className="w-90 h-100 rounded-2xl" />
            <img src="/images/don2.jpg" alt=".." className="w-90 h-100 rounded-2xl" />
            <img src="/images/don3.jpg" alt=".." className="w-90 h-100 rounded-2xl" />
          </div>
          <div className="donations-text">
            <p>Uganda Youth Brass Band Children receiving and unpacking new donated instruments.</p>
            <p>Those instruments were donated by <span>"Arturo Sandoval Institute from USA."</span></p>
          </div>
        </div>
      </motion.div>
      <motion.div>
        <div className="container don-video relative">
          <video muted playsInline loop autoPlay width="900">
            <source src="/images/donvid.mp4" type="video/mp4" className="w-100"/>
          </video>
          <marquee className="absolute bottom-5">
            <p className="text-4xl text-red-500 font-semibold">🎺"Donation" Uganda Youth Brass Band children testing new 🎺🥁instruments on practice grounds in Namalere, Wakiso District.🎺</p>
          </marquee>
        </div>
      </motion.div>
      <motion.div
      initial={{opacity:0, x:70}}
      whileInView={{opacity:1, x:0}}
      transition={{duration:0.6}}>
        <div className="side">
          <div className="side1 mb-10 flex-2 font-normal text-xl leading-8">
            <h1 className="">Music Lessons</h1>
            <p>Ms Sara Gmeinwieser from Germany training with our children at Uganda youth Brass Band in music reading classes.</p><br/>
            <p>Our children are being advanced in sight reading like professional personnels</p>
          </div>
          <div className="flex-3">
            <img src="/images/white2.jpeg" alt=".." className="w-100 h-100 rounded-2xl" />
          </div>
        </div>
      </motion.div>
      <motion.div>
        <div className="side">
          <div className="flex-2">
            <img src="/images/img4.jpg" alt=".." className="imm"/>
          </div>
          <div className="side1 mb-10 flex-3 font-normal text-xl">
            <h1 className="text-4xl">Your Support Changes</h1>
            <h2>Children's Lives</h2>
            <p className="font-semibold text-md">To our amazing Uganda Youth Brass Band family — from the bottom of our hearts, THANK YOU.💛</p><br/>
            <p className="leading-8">Our children are sending their warmest love and deepest appreciation to each and every one of you who stands with us in this life-changing mission. Whether you're following our page, leaving kind comments, liking, sharing our posts,
               or most importantly — donating — you are making a real difference.</p><br/>
            <p className="mm">We want you to know that we never take your kindness for granted. Your support is not just appreciated, it's essential. Our organization is powered 100% by donations, and without your generosity, we simply could not do what we do.</p>
          </div>
        </div>
      </motion.div>
      <motion.div>
        <section className="services">
          <div className="container">
            <h className="text-xl text-gray-500 font-bold">Services</h>
            <p className="font-semibold text-5xl">What we do 
              <span className="font-light text-4xl"> for Children</span></p>
            <div className="serve">
              <div>
                <FaHandHoldingMedical size={90} color="red"/>
                <p className="font-medium gap-2 text-lg">Offer Medical Help</p>
              </div>
              <div>
                <IoSchoolSharp size={90} color="red"/>
                <p className="font-medium gap-2 text-lg">School Sponsorship</p>
              </div>
              <div>
                <GiMusicalScore size={90} color="red"/>
                <p className="font-medium gap-2 text-lg">Certificate in Music Reading</p>
              </div>
              <div>
                <GiLovers size={90} color="red"/>
                <p className="font-medium gap-2 text-lg">Love & Care</p>
              </div>
            </div>
          </div>
          <div className="services-subtitle">
            <h5>What we Stand For</h5>
            <h2>Uganda Youth Brass Band <span className="font-light">Objectives</span></h2>
            <p className="text-xl text-gray-900 font-light">The Uganda Youth Brass Band exists to achieve the following objectives.
              Building young talent. Inspiring discipline.<br/> Transforming communities through music.
            </p>
          </div>
          <div className="objectives-grid">
          {objectives.map((item) => (
            <article className="objective-card" key={item.number}>
              <div className="objective-top">
                <span className="objective-number">
                  {item.number}
                </span>
                <span className="objective-icon">
                  {item.icon}
                </span>
              </div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <div className="objective-line"></div>
            </article>
          ))}        </div>
        <div className="objectives-footer">
          <p>
            Together, we are building a generation of
            disciplined, talented and empowered young people.
          </p>
        </div>
        </section>
      </motion.div>
      <div className="sub">
        <h className="text-4xl font-semibold">Subscribe.</h>
        <input type="email" id="sub-mail" placeholder="Enter your E-mail"/>
        <button type="submit" id="sub-btn">Submit</button>
      </div>
    </div>
  )
}

export default Home
