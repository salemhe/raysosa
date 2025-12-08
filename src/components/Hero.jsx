// import { useEffect, useState } from "react";
// import { Menu, X } from "lucide-react"; 
// import { motion } from "framer-motion";
// import logo from "../assets/images/logo.png";
// import heroVideo from "../assets/images/home.mp4";

// export default function HeroNav() {
//   const [open, setOpen] = useState(false);
//   const [scrolled, setScrolled] = useState(false);
//   const [animateIcon, setAnimateIcon] = useState(false);

//   const links = [
//     { name: "About Us", href: "#about" },
//     { name: "Services", href: "#services" },
//     { name: "Gallery", href: "#gallery" },
//     { name: "Membership Tiers", href: "#membership" },
//     { name: "Contact Us", href: "#contact" },
//   ];

//   useEffect(() => {
//     const handleScroll = () => setScrolled(window.scrollY > 80);
//     window.addEventListener("scroll", handleScroll);
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   const triggerSpin = () => {
//     setAnimateIcon(true);
//     setTimeout(() => setAnimateIcon(false), 500);
//   };

//   return (
//     <section id="hero" className="relative min-h-screen w-full overflow-hidden">

//       {/* VIDEO BACKGROUND */}
//       <video
//         className="absolute inset-0 w-full h-full object-cover"
//         src={heroVideo}
//         autoPlay
//         muted
//         loop
//       />

//       {/* DARK OVERLAY */}
//       <div className="absolute inset-0 bg-black/60" />

//       {/* NAVBAR */}
//       <header
//         className={`fixed top-0 left-0 w-full z-50 transition-all duration-500
//         ${scrolled ? "bg-black/70 backdrop-blur-md shadow-lg" : "bg-transparent"}`}
//       >
//         <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between text-white">
//           <img src={logo} alt="Logo" className="h-12 cursor-pointer" />

//           {/* DESKTOP LINKS */}
//           <nav className="hidden md:flex gap-8 text-sm font-medium tracking-wide uppercase">
//             {links.map((link) => (
//               <a
//                 key={link.name}
//                 href={link.href}
//                 className="relative text-white/80 hover:text-white transition
//                 after:absolute after:left-0 after:-bottom-1 after:h-[2px]
//                 after:w-0 after:bg-white after:transition-all duration-300 hover:after:w-full"
//               >
//                 {link.name}
//               </a>
//             ))}
//           </nav>

//           {/* MOBILE MENU ICON */}
//           <button
//             onClick={() => {
//               triggerSpin();
//               setOpen(true);
//             }}
//             className={`md:hidden text-3xl text-white transition-transform
//             ${animateIcon ? "animate-spin" : ""}`}
//           >
//             <Menu size={28} />
//           </button>
//         </div>
//       </header>

//       {/* MOBILE MENU */}
//       <motion.div
//         initial={{ x: "100%", opacity: 0 }}
//         animate={{ x: open ? "0%" : "100%", opacity: open ? 1 : 0 }}
//         transition={{ duration: 0.5 }}
//         className="fixed inset-0 z-50 flex flex-col backdrop-blur-xl bg-black/85 text-white"
//       >
//         <div className="flex justify-between items-center p-6 border-b border-white/10">
//           <img src={logo} alt="Logo" className="h-10" />
//           <button
//             onClick={() => {
//               triggerSpin();
//               setOpen(false);
//             }}
//             className={`h-12 w-12 flex items-center justify-center rounded-full bg-white text-black transition-transform duration-500
//             ${animateIcon ? "animate-spin" : ""}`}
//           >
//             <X size={20} />
//           </button>
//         </div>

//         <nav className="flex flex-col gap-10 justify-center flex-1 pl-8 text-2xl font-semibold uppercase">
//           {links.map((link) => (
//             <a
//               key={link.name}
//               href={link.href}
//               onClick={() => setOpen(false)}
//               className="hover:text-white transition"
//             >
//               {link.name}
//             </a>
//           ))}
//         </nav>
//       </motion.div>

//       {/* HERO CONTENT */}
//       <div className="relative z-10 px-6 min-h-[115vh] flex flex-col justify-center items-center pt-32 md:pt-40">
//         <div className="max-w-4xl text-white text-center mx-auto">
//           <h1 className="text-5xl sm:text-6xl font-extrabold leading-tight">
//             <motion.span
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.6 }}
//             >
//               Welcome To Raysosa
//             </motion.span>
//             <motion.span
//               className="block text-white"
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.6, delay: 0.3 }}
//             >
//               Resources Limited
//             </motion.span>
//           </h1>

//           <motion.p
//             className="mt-6 text-base sm:text-lg text-white/80 leading-relaxed max-w-xl md:mx-auto"
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.6, delay: 0.6 }}
//           >
//             {/* Elevate your hospitality with customizable, premium amenities that tell your brand's story and create unforgettable guest experiences. */}
//             Premium hotel amenities and customizable hospitality solutions that reflect your brand and deliver unforgettable guest experiences.
//           </motion.p>

//           <motion.div
//             className="mt-10 flex flex-col sm:flex-row gap-4 justify-center"
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.6, delay: 0.9 }}
//           >
//             <a
//               href="#contact"
//               className="flex items-center justify-center bg-white text-black py-3 px-9 rounded-md font-semibold transition transform hover:scale-105 hover:shadow-lg"
//             >
//               Begin Your Transformation
//             </a>

//             <a
//               href="#product"
//               className="flex items-center justify-center border border-white py-3 px-9 rounded-md transition transform hover:scale-105 hover:bg-white hover:text-black"
//             >
//               Explore Products
//             </a>
//           </motion.div>
//         </div>
//       </div>
//     </section>
//   );
// }



import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react"; 
import { motion } from "framer-motion";
import logo from "../assets/images/logo.png";
import heroVideo from "../assets/images/home.mp4";

export default function HeroNav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [animateIcon, setAnimateIcon] = useState(false);

  const links = [
    { name: "About Us", href: "#about" },
    { name: "Products", href: "#product" },
    // { name: "Frequently Asked Q", href: "#faq" },
    { name: "Gallery", href: "#gallery" },
    { name: "Frequently Asked Q", href: "#cta" },
    { name: "Contact Us", href: "#contact" },
  ];

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const triggerSpin = () => {
    setAnimateIcon(true);
    setTimeout(() => setAnimateIcon(false), 500);
  };

  return (
    <section id="hero" className="relative min-h-screen w-full overflow-hidden">

      {/* VIDEO BACKGROUND */}
      <video
        className="absolute inset-0 w-full h-full object-cover"
        src={heroVideo}
        autoPlay
        muted
        loop
      />

      {/* BLUE OVERLAY (Royal Blue Tint) */}
      <div className="absolute inset-0 bg-[#0a1a3c]/70" />

      {/* NAVBAR */}
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500
        ${scrolled 
          ? "bg-[#0a1a3c]/90 backdrop-blur-md shadow-lg" 
          : "bg-transparent"}`}
      >
        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between text-white">
          <img src={logo} alt="Logo" className="h-12 cursor-pointer" />

          {/* DESKTOP LINKS */}
          <nav className="hidden md:flex gap-8 text-sm font-medium tracking-wide uppercase">
            {links.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="relative text-white/80 hover:text-[#d4af37] transition
                after:absolute after:left-0 after:-bottom-1 after:h-[2px]
                after:w-0 after:bg-[#d4af37] after:transition-all duration-300 hover:after:w-full"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* MOBILE MENU ICON */}
          <button
            onClick={() => {
              triggerSpin();
              setOpen(true);
            }}
            className={`md:hidden text-3xl text-white transition-transform
            ${animateIcon ? "animate-spin" : ""}`}
          >
            <Menu size={28} />
          </button>
        </div>
      </header>

      {/* MOBILE MENU */}
      <motion.div
        initial={{ x: "100%", opacity: 0 }}
        animate={{ x: open ? "0%" : "100%", opacity: open ? 1 : 0 }}
        transition={{ duration: 0.5 }}
        className="fixed inset-0 z-50 flex flex-col backdrop-blur-xl bg-[#0a1a3c]/95 text-white"
      >
        <div className="flex justify-between items-center p-6 border-b border-white/10">
          <img src={logo} alt="Logo" className="h-10" />
          <button
            onClick={() => {
              triggerSpin();
              setOpen(false);
            }}
            className={`h-12 w-12 flex items-center justify-center rounded-full bg-[#d4af37] text-black transition-transform duration-500
            ${animateIcon ? "animate-spin" : ""}`}
          >
            <X size={20} />
          </button>
        </div>

        <nav className="flex flex-col gap-10 justify-center flex-1 pl-8 text-2xl font-semibold uppercase">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setOpen(false)}
              className="hover:text-[#d4af37] transition"
            >
              {link.name}
            </a>
          ))}
        </nav>
      </motion.div>

      {/* HERO CONTENT */}
      <div className="relative z-10 px-6 min-h-[115vh] flex flex-col justify-center items-center pt-32 md:pt-40">
        <div className="max-w-4xl text-white text-center mx-auto">
          <h1 className="text-5xl sm:text-6xl font-extrabold leading-tight">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              Welcome To Raysosa
            </motion.span>
            <motion.span
              className="block text-[#d4af37]"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              Resources Limited
            </motion.span>
          </h1>

          <motion.p
            className="mt-6 text-base sm:text-lg text-white/85 leading-relaxed max-w-xl md:mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            Premium hotel amenities and customizable hospitality solutions that
            reflect your brand and deliver unforgettable guest experiences.
          </motion.p>

          <motion.div
            className="mt-10 flex flex-col sm:flex-row gap-4 justify-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.9 }}
          >
            <a
              href="#contact"
              className="flex items-center justify-center bg-[#d4af37] text-black py-3 px-9 rounded-md font-semibold transition transform hover:scale-105 hover:shadow-lg"
            >
              Begin Your Transformation
            </a>

            <a
              href="#product"
              className="flex items-center justify-center border border-[#d4af37] text-white py-3 px-9 rounded-md transition transform hover:scale-105 hover:bg-[#d4af37] hover:text-black"
            >
              Explore Products
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}



