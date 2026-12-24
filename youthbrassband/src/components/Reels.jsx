import { motion } from 'framer-motion'
import Navbar from './Navbar'

const Reels = () => {
  const reels = [
    "DgAv84tI8AE",
    "DgF4rHood-A",
    "DfnERB0IqY7",
    "DfaJdZ6o_Ey",
    "DfIyGVdI4mQ",
    "DfCW_jWIP-A",
    "De7MzuvodhY",
    "De4r4vFouRB",
    "DecR5n_oyV5",
    "Dei1q_ooyZu",
    "DeGj2RKIF2T",
    "DdJeHNeoh7I",
    "DcQZ-dYo2YT",
    "DgwcVfIo8Fa",
    "DgqOqQkP1hB",
    "DgdK45_skLe",
    "DgWp810oqjI",
    "Df24vz0MdtH",
    "DfKqpKtIosU",
    "De7MzuvodhY",
    "De4r4vFouRB",
    "DemgfotIxe_",
    "DeSEJMwISD2",
    "DeGj2RKIF2T",
    "Dd61e5LIjsT",
    "Dd13lktIHfc",
    "DdiyyXHoWDA",

  ]
  return (
    <>
      <motion.div 
    initial={{opacity:0, y:50}}
        whileInView={{opacity:1, y:0}}
        transition={{duration:0.6}}>
      <div className="reels">
        <Navbar />
         <section className='container support'>
            <h1 className='volunteer '>Uganda Youth Brass Band</h1>
            <h1 className='volunteer'>Instagram Reels</h1>
          </section>
          <div className='reel-text text-white p-10'>
            <h className="reel-head">Watch Our Members Play</h>
            <p>Watch our members practice, perform, and grow. Every reel is real. Every sound is from our ground in Namalere and Luzira.</p>
            <p>Here you will see our members learning trumpet, trombone, euphonium, tenor horn, Balton, and saxophone, with discipline, love, and hard work, with no time to relax.</p>
            <p>Please watch, like, share, and follow us. Your share can reach a donor who can help us with an instrument, a vehicle, a practice space, or school support.</p>
          </div>
          <div className='vtext'>
            <p>Talents</p>
          </div>
      </div>
    </motion.div>
    <section>
      <div className='reels-grid'>
        {reels.map((id) => (
          <div className='reels-item' key={id}>
            <iframe
              src={`https://www.instagram.com/reel/${id}/embed`}
              width="400"
              height="480"
              frameBorder="0"
              allowFullScreen
              allow='autoplay'
            ></iframe>
          </div>
        ))}
      </div>
    </section>
    </>
  )
}

export default Reels
