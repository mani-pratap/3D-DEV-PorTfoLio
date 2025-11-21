import React, { useRef, useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { socials } from "../constants";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Link } from "react-scroll";

const Navbar = () => {
  const navRef = useRef(null);
  const linkRef = useRef([]);
  const contactRef = useRef(null);
  const [open, setOpen] = useState(false);
  const tl = useRef(null);
  const [showBurger, setShowBurger] = useState(true);

  // scroll - hide burger
  useEffect(() => {
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      setShowBurger(currentScrollY <= lastScrollY || currentScrollY < 10);

      lastScrollY = currentScrollY;
    };
    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // GSAP timeline setup
  useGSAP(() => {
    // initial positions
    gsap.set(navRef.current, { xPercent: 100 });
    gsap.set([linkRef.current, contactRef.current], { opacity: 0, x: -20 });

    // timeline
    tl.current = gsap
      .timeline({ paused: true })
      .to(navRef.current, { xPercent: 0, duration: 1, ease: "power3.out" })
      .to(
        linkRef.current,
        { opacity: 1, x: 0, stagger: 0.2, duration: 0.5, ease: "power2.out" },
        "<"
      )
      .to(
        contactRef.current,
        { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" },
        "<+0.2"
      );
  }, []);

  const toggleMenu = () => {
    if (open) {
      tl.current.reverse();
    } else {
      tl.current.play();
    }
    setOpen(!open);
  };

  return (
    <>
      {/* HAMBURGER BUTTON USING LUCIDE-REACT */}
      <div
        className="fixed z-50 flex items-center justify-center bg-black text-white rounded-full cursor-pointer w-10 h-10 md:w-13 md:h-13 top-4 right-10 transition-all duration-300"
        onClick={toggleMenu}
        style={
          showBurger
            ? { clipPath: "circle(50% at 50% 50%)" }
            : { clipPath: "circle(0% at 50% 50%" }
        }>
        {open ? (
          <X className="w-6 h-6 md:w-10 md:h-10 transition-all duration-300" />
        ) : (
          <Menu className="w-6 h-6 md:w-8 md:h-8 transition-all duration-300" />
        )}
      </div>

      {/* NAV MENU */}
      <nav
        ref={navRef}
        className="fixed z-40 flex flex-col justify-between h-full px-10 uppercase bg-black text-white/70 pt-25 gap-y-5 md:w-1/2 md:left-1/2">
        <div className="flex flex-col text-2xl gap-y-2 md:text-3xl lg:text-5xl">
          {["home", "services", "about", "work", "contact"].map(
            (section, index) => (
              <div key={index} ref={(el) => (linkRef.current[index] = el)}>
                <Link
                  className="transition-colors duration-300 cursor-pointer hover:text-white"
                  to={`${section}`}
									smooth offset={0} duration={1000}>
                  {section}
                </Link>
              </div>
            )
          )}
        </div>

        {/* CONTACT + SOCIALS */}
        <div
          ref={contactRef}
          className="flex flex-col flex-wrap gap-8 md:flex-row pb-10">
          <div className="font-light">
            <p className="tracking-wider text-white/50 cursor-pointer">
              E-mail
            </p>
            <p className="text-xl tracking-widest lowercase text-pretty cursor-pointer">
              pratapmanish63@gmail.com
            </p>
          </div>

          <div className="font-light">
            <p className="tracking-wider text-white/50 cursor-pointer">
              Social Media
            </p>
            <div className="flex flex-col flex-wrap md:flex-row gap-x-2">
              {socials.map((social, index) => (
                <a
                  href={social.href}
                  key={index}
                  className="text-sm leading-loose tracking-widest uppercase hover:text-white transition-colors duration-300 cursor-pointer">
                  {social.name}
                </a>
              ))}
            </div>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
