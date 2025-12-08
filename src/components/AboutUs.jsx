// import { motion } from "framer-motion";import { Info, Target, BookOpen, EyeClosedIcon, Eye } from "lucide-react"; 
// import aboutImage from "../assets/images/story.jpg";

// export default function AboutSection() {
//   const sections = [
//     {
//       title: "About Us",
//       icon: <Info size={20} />,
//       content:
//         "Raysosa Resources Limited is a forward-thinking hospitality supply company based in Lagos, Nigeria. Registered under RC 1044055, our mission is to provide premium, reliable, and customizable hotel amenities that enhance the guest experience and strengthen our clients’ brand identity. We supply hotels, guest houses, serviced apartments, lounges, and corporate facilities with a wide range of essential items — from toiletries to in-room accessories, kitchen tools, and household supplies.",
//     },
//     {
//       title: "Our Vision",
//       icon: <Eye size={20} />,
//       content:
//         "To redefine amenity supply through outstanding service, sustainable practices, and unwavering quality.",
//     },
//     {
//       title: "Our Mission",
//       icon: <Target size={22} />,
//       content:
//         "To be the most responsive and trusted partner for hotels, providing exceptional, customizable amenity solutions that enhance guest satisfaction and support our clients’ brand identity.",
//     },
//     {
//       title: "Our Story",
//       icon: <BookOpen size={22} />,
//       content:
//         "Raysosa Resources Limited was founded on a simple belief: hospitality is a story told through details. Every item a guest touches — a bar of soap, a toothbrush, a pair of slippers — contributes to the overall experience. We saw an opportunity to partner with hotels by supplying thoughtfully designed amenities that are stylish, consistent, and memorable. We are not just suppliers — we are experience enablers, committed to helping hotels communicate excellence through the little things. Our startup background is our advantage: we are flexible, responsive, and actively engaged in every client relationship.",
//     },
//   ];

//   const containerVariants = {
//     hidden: {},
//     show: { transition: { staggerChildren: 0.25 } }
//   };

//   const headingVariants = {
//     hidden: { opacity: 0, y: 30 },
//     show: { opacity: 1, y: 0, transition: { duration: 0.8 } }
//   };

//   const imageVariants = {
//     hidden: { opacity: 0, scale: 0.94 },
//     show: { opacity: 1, scale: 1, transition: { duration: 0.8, delay: 0.2 } }
//   };

//   const itemVariants = {
//     hidden: { opacity: 0, y: 20 },
//     show: { opacity: 1, y: 0, transition: { duration: 0.6 } }
//   };

//   const iconVariants = {
//     hidden: { scale: 0 },
//     show: { scale: 1, transition: { duration: 0.5 } }
//   };

//   return (
//     <section id="about" className="relative w-full bg-white py-24">
//       <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row gap-16">
        
//         {/* LEFT SIDE */}
//         <motion.div
//           className="md:w-1/2 flex flex-col gap-8 md:sticky md:top-24"
//           initial="hidden"
//           whileInView="show"
//           viewport={{ once: true, amount: 0.3 }}
//           variants={containerVariants}
//         >
//           <motion.h1
//             className="text-3xl md:text-4xl font-bold relative inline-block mb-4 text-black"
//             variants={headingVariants}
//           >
//             Hospitality is a Story Told Through Details
//             <span className="absolute left-0 -bottom-2 w-24 h-1 bg-black rounded-full"></span>
//           </motion.h1>

//           <motion.div
//             className="rounded-xl overflow-hidden shadow-[0_15px_50px_rgba(0,0,0,0.25)]"
//             variants={imageVariants}
//           >
//             <img
//               src={aboutImage}
//               alt="About Raysosa"
//               className="h-[480px] sm:h-[700px] w-full object-cover brightness-[0.95]"
//             />
//           </motion.div>
//         </motion.div>

//         {/* RIGHT SIDE */}
//         <motion.div
//           className="md:w-1/2 flex flex-col gap-14 relative"
//           initial="hidden"
//           whileInView="show"
//           viewport={{ once: true, amount: 0.3 }}
//           variants={containerVariants}
//         >
//           {/* Vertical line */}
//           <div className="absolute left-8 top-0 w-[2px] h-full bg-black/80"></div>

//           {sections.map((section) => (
//             <motion.div
//               key={section.title}
//               className="flex items-start gap-6 relative z-10"
//               variants={itemVariants}
//             >
//               {/* ICON */}
//               <motion.div
//                 className="flex-shrink-0 p-4 rounded-full bg-black text-white shadow-lg ring-1 ring-black/30"
//                 variants={iconVariants}
//               >
//                 {section.icon}
//               </motion.div>

//               {/* TEXT */}
//               <div>
//                 <h3 className="text-2xl font-semibold mb-2 text-black">
//                   {section.title}
//                 </h3>
//                 <p className="text-gray-700 leading-relaxed">
//                   {section.content}
//                 </p>
//               </div>
//             </motion.div>
//           ))}
//         </motion.div>
//       </div>
//     </section>
//   );
// }



import { motion } from "framer-motion";
import { Info, Target, BookOpen, Eye } from "lucide-react"; 
import aboutImage from "../assets/images/story.jpg";

export default function AboutSection() {
  const sections = [
    {
      title: "About Us",
      icon: <Info size={20} />,
      content:
        "Raysosa Resources Limited is a forward-thinking hospitality supply company based in Lagos, Nigeria. Registered under RC 1044055, our mission is to provide premium, reliable, and customizable hotel amenities that enhance the guest experience and strengthen our clients’ brand identity. We supply hotels, guest houses, serviced apartments, lounges, and corporate facilities with a wide range of essential items — from toiletries to in-room accessories, kitchen tools, and household supplies.",
    },
    {
      title: "Our Vision",
      icon: <Eye size={20} />,
      content:
        "To redefine amenity supply through outstanding service, sustainable practices, and unwavering quality.",
    },
    {
      title: "Our Mission",
      icon: <Target size={22} />,
      content:
        "To be the most responsive and trusted partner for hotels, providing exceptional, customizable amenity solutions that enhance guest satisfaction and support our clients’ brand identity.",
    },
    {
      title: "Our Story",
      icon: <BookOpen size={22} />,
      content:
        "Raysosa Resources Limited was founded on a simple belief: hospitality is a story told through details. Every item a guest touches — a bar of soap, a toothbrush, a pair of slippers — contributes to the overall experience. We saw an opportunity to partner with hotels by supplying thoughtfully designed amenities that are stylish, consistent, and memorable. We are not just suppliers — we are experience enablers, committed to helping hotels communicate excellence through the little things. Our startup background is our advantage: we are flexible, responsive, and actively engaged in every client relationship.",
    },
  ];

  const containerVariants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.25 } }
  };

  const headingVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8 } }
  };

  const imageVariants = {
    hidden: { opacity: 0, scale: 0.94 },
    show: { opacity: 1, scale: 1, transition: { duration: 0.8, delay: 0.2 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const iconVariants = {
    hidden: { scale: 0 },
    show: { scale: 1, transition: { duration: 0.5 } }
  };

  return (
    <section id="about" className="relative w-full bg-white py-24">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row gap-16">
        
        {/* LEFT SIDE */}
        <motion.div
          className="md:w-1/2 flex flex-col gap-8 md:sticky md:top-24"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          variants={containerVariants}
        >
          <motion.h1
            className="text-3xl md:text-4xl font-bold relative inline-block mb-4 text-[#0a1a3c]"
            variants={headingVariants}
          >
            Hospitality is a Story Told Through Details
            <span className="absolute left-0 -bottom-2 w-24 h-1 bg-[#d4af37] rounded-full"></span>
          </motion.h1>

          <motion.div
            className="rounded-xl overflow-hidden shadow-[0_15px_50px_rgba(0,0,0,0.15)]"
            variants={imageVariants}
          >
            <img
              src={aboutImage}
              alt="About Raysosa"
              className="h-[480px] sm:h-[700px] w-full object-cover brightness-[0.97]"
            />
          </motion.div>
        </motion.div>

        {/* RIGHT SIDE */}
        <motion.div
          className="md:w-1/2 flex flex-col gap-14 relative"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          variants={containerVariants}
        >
          {/* Blue vertical line */}
          <div className="absolute left-8 top-0 w-[2px] h-full bg-[#0a1a3c]/90"></div>

          {sections.map((section) => (
            <motion.div
              key={section.title}
              className="flex items-start gap-6 relative z-10"
              variants={itemVariants}
            >
              {/* ICON */}
              <motion.div
                className="flex-shrink-0 p-4 rounded-full bg-[#0a1a3c] text-[#d4af37] shadow-lg ring-1 ring-[#0a1a3c]/40"
                variants={iconVariants}
              >
                {section.icon}
              </motion.div>

              {/* TEXT */}
              <div>
                <h3 className="text-2xl font-semibold mb-2 text-[#0a1a3c]">
                  {section.title}
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  {section.content}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
