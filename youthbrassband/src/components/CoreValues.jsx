import React from 'react'
import {
    FaMusic,
    FaHandshake,
    FaTrophy,
    FaUser,
    FaHeart,
    FaHandsHelping,
    FaStar,
} from "react-icons/fa"

const CoreValues = () => {
    const coreValues = [
        {

    icon: <FaMusic />,

    title: "Discipline",

    description:

      "We uphold discipline in practice, performance, and conduct. Discipline builds character and creates excellence in music and life."

  },

  {

    icon: <FaHandshake />,

    title: "Integrity",

    description:

      "We are honest, transparent, and accountable in all UYBB activities, finances, and relationships. Integrity earns the trust of members, parents, and donors."

  },

  {

    icon: <FaTrophy />,

    title: "Excellence",

    description:

      "We commit to the highest standards in music performance, unity, and service. We strive to be like BIA and other world-class bands."

  },

  {

    icon: <FaUser />,

    title: "Unity",

    description:

      "We work together as one band, one family. Every instrument matters, every member is valued, and we succeed together."

  },

  {

    icon: <FaHeart />,

    title: "Respect",

    description:

      "We respect each other, our trainers, community, culture, and instruments. Respect creates a safe space for all members to grow."

  },

  {

    icon: <FaHandsHelping />,

    title: "Service to Community",

    description:

      "We use our talent to bring hope, discipline, and joy to our branches in Wakiso District & Kampala District. UYBB exists to serve, not just to perform."

  },

  {

    icon: <FaStar />,

    title: "Youth Empowerment",

    description:

      "We believe every young person has talent and purpose. UYBB equips its members with skills, leadership, and opportunities for a better future."

  }
    ]
  return (
    <>
        <section className="uybb-core-section">

      {/* Musical side decoration */}

      <div className="core-music-decoration">

        <FaMusic className="music-note note-one" />

        <FaMusic className="music-note note-two" />

        <FaMusic className="music-note note-three" />

        <div className="music-staff">

          <span>𝄞</span>

        </div>

        <div className="core-side-text">

          <h2>What We</h2>

          <h2>Stand For</h2>

          <p>

            Our values guide our actions,

            inspire our members and shape

            the future of our community.

          </p>

        </div>

      </div>

      {/* Main content */}

      <div className="core-content">

        <div className="core-header">

          <span className="core-label">OUR CORE VALUES</span>

          <h1>

            What We <strong>Stand For</strong>

          </h1>

          <p>

            Our core values guide our mission and shape

            a better future for our community.

          </p>

          <div className="header-underline"></div>

        </div>

        <div className="core-values-grid">

          {coreValues.map((value, index) => (

            <div className="core-value-card" key={index}>

              <div className="core-value-icon">

                {value.icon}

              </div>

              <h3>{value.title}</h3>

              <p>{value.description}</p>

              <div className="core-card-line"></div>

            </div>

          ))}

        </div>

      </div>

    </section>
    </>
  )
}

export default CoreValues
