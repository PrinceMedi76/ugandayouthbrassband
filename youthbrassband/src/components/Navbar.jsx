import { Link } from "react-router-dom";
import { useState, useEffect } from "react";

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
  useEffect(()=> {
    const handleScroll = () => {
      setScrolled(window.scrollY > 5);
    }
    window.addEventListener('scroll', handleScroll);

    return ()=> {
      window.removeEventListener('scroll', handleScroll);
    }
  }, [])

  return (
    <div className={`navme fixed-top ${scrolled ? "bg-white": ""}`}>
        <nav className="navbar sm:navbar-expand bg-transparent">
  <div class="container-fluid">
    <a class="navbar-brand" href="#">
        <img src='./images/newlogo.png' alt="Logo" />
    </a>
    <button class="btn-icon navbar-toggler" type="button" data-bs-toggle="drawer" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
      <span class={`navbar-toggler-icon ${scrolled?"text-black":"text-white"}`} aria-hidden="true"></span>
    </button>
    <dialog class="drawer drawer-end" tabindex="-1" id="navbarNav" aria-labelledby="navbarNavLabel">
      <div class="drawer-header">
        <h5 class="drawer-title" id="navbarNavLabel">Menu</h5>
        <button type="button" class="btn2 btn-close" data-bs-dismiss="drawer" aria-label="Close"></button>
      </div>
      <div class="drawer-body d-flex flex-row-reverse">
        <ul class={`navbar-nav fs-lg gap-6 text-amber-50 ${scrolled?"text-black font-semibold":"text-white"}`}>
          <li class="nav-item hover-lift">
            <Link to='/'>
              <a class="nav-link active" aria-current="page" href="#">Home</a>
            </Link>
          </li>
          <li class="nav-item hover-lift dropdown">
              <a class="nav-link" href="#">About Us</a>
              <ul className="dropdown-menu text-start">
              <Link to='/about'>
                <li>
                  <a href="">About Us</a>
                </li>
              </Link>
              <Link to='/aboutd'>
                <li>
                  <a href="">About Director</a>
                </li>
              </Link>
            </ul>
          </li>
          <li class="nav-item hover-lift dropdown">
            <a class="nav-link" href="#">Media & Press</a>
            <ul className="dropdown-menu">
              <Link to='/media'><li><a href="">Media</a></li></Link>
              <Link to='/reels'><li><a href="">Reels</a></li></Link>
              <Link to='/gallery'>
                <li>
                  <a href="">Gallery</a>
                </li>
              </Link>
            </ul>
          </li>
           <li class="nav-item hover-lift">
            <Link to='/newstories'>
              <a class="nav-link" href="#">News & Stories</a>
            </Link>
          </li>
           <li class="nav-item hover-lift dropdown">
              <a class="nav-link" href="#">Get Involved</a>
              <ul className="dropdown-menu text-start">
              <Link to='/volunterwithus'>
                <li className="text-lg ">
                  <a href="">Volunteer With Us</a>
                </li>
              </Link>
              <Link to='/joinus'>
                <li>
                  <a href="">Join Us</a>
                </li>
              </Link>
            </ul>
          </li>
          <li class="nav-item hover-lift">
            <Link to='/supportus'>
              <a class="nav-link" href="#">Support Us</a>
            </Link>
          </li>
          <li class="nav-item hover-lift">
            <Link to='/contactus'>
              <a class="nav-link" href="#">Contact Us</a>
            </Link>
          </li>
          <li class="nav-item hover-lift">
              <button type="button" className="donate-btn">Donate 🤍</button> 
          </li>
        </ul>
      </div>
    </dialog>
  </div>
</nav>
    </div>
  )
}

export default Navbar
