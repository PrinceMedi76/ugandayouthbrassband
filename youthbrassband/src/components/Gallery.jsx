import Navbar from "./Navbar"
import {motion} from "motion/react"

const Gallery = () => {
  const images = [
    {id:1, src: "/images/whitetraining.jpeg", title: "Photo 1"},
    {id:2, src: "/images/img2.jpg", title: "Photo 2"},
    {id:3, src: "/images/img1.jpg", title: "Photo 3"},
    {id:4, src: "/images/img4.jpg", title: "Photo 4"},
    {id:5, src: "/images/white2.jpeg", title: "Photo 5"},
    {id:6, src: "/images/paradekids.jpeg", title: "Photo 6"},
    {id:7, src: "/images/img3.jpg", title: "Photo 7"},
    {id:8, src: "/images/img5.jpg", title: "Photo 8"},
    {id:9, src: "/images/img6.JPG", title: "Photo 9"},
    {id:10, src: "/images/img7.jpg", title: "Photo 10"},
    {id:11, src: "/images/img8.jpg", title: "Photo 10"},
    {id:12, src: "/images/img9.jpg", title: "Photo 10"},
    {id:13, src: "/images/img10.jpg", title: "Photo 10"},
    {id:14, src: "/images/img10.jpg", title: "Photo 10"},
    {id:15, src: "/images/img11.jpg", title: "Photo 10"},
    {id:16, src: "/images/img12.jpg", title: "Photo 10"},
    {id:17, src: "/images/img13.jpg", title: "Photo 10"},
    {id:18, src: "/images/img14.jpg", title: "Photo 10"},
    {id:19, src: "/images/img15.jpg", title: "Photo 10"},
    {id:20, src: "/images/img16.jpg", title: "Photo 10"},
    {id:21, src: "/images/mm1.jpeg", title: "Photo 10"},
    {id:22, src: "/images/mm2.jpeg", title: "Photo 10"},
    {id:23, src: "/images/mm3.jpeg", title: "Photo 10"},
    {id:24, src: "/images/mm4.jpeg", title: "Photo 10"},
    {id:25, src: "/images/mm5.jpeg", title: "Photo 10"},
    {id:26, src: "/images/mm6.jpeg", title: "Photo 10"},
    {id:27, src: "/images/mm7.jpeg", title: "Photo 10"},
    {id:28, src: "/images/mm8.jpeg", title: "Photo 10"},
    {id:29, src: "/images/mm9.jpeg", title: "Photo 10"},
    {id:30, src: "/images/mm10.jpeg", title: "Photo 10"},
    {id:32, src: "/images/mm11.jpeg", title: "Photo 10"},
  ]

  return (
    <div className="gallery">
      <Navbar />
      <div className="gallery-header">
        <h1>Our Story In Pictures</h1>
        <p>
          From 7 instruments to a movement of 102+ members. From a small ground in Namalere to recognition in the USA and UK.
          Here you will see our members in Namalere, Wakiso District, and in Luzira,
           Kampala District Branch,
           practicing, performing, smiling, and dreaming big.
        </p>
        <div className="justify-center align-middle flex mt-10">
          <h className="text-3xl text-red-300 font-semibold">Every photo is a story of hope. Every smile is proof
             that music can change lives</h>
        </div>
      </div>
      <div className="gallery-images">
        {images.map((images) => (
          <motion.div
          initial={{opacity:0, y:70}}
      whileInView={{opacity:1, x:0}}
      transition={{duration:0.6}}>
            <div className="gallery-card" key={images.id}>
              <img src={images.src} alt={images.title} className="w-100 h-100 rounded-2xl"/>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

export default Gallery

