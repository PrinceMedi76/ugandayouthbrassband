
import { useEffect,useState } from 'react'

const ScrollToTop = () => {
    const [vissible, setVissible] = useState(false)
    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 200) {
                setVissible(true)
            } else {
                setVissible(false)
            }
        }
        window.addEventListener('scroll', handleScroll)
        return () => {
            window.removeEventListener('scroll', handleScroll)
        }
    }, [])
    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        })
    }
  return (
    (vissible && (
        <button
          onClick={scrollToTop}
          className="scrollBtn"
        >
            <i className="bi bi-arrow-up"></i>
        </button>
    ))
)
  
}

export default ScrollToTop
