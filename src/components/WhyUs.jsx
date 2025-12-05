// import { motion } from "framer-motion";
// import { Info, Target, BookOpen } from "lucide-react"; 
// import aboutImage from "../assets/images/story.jpg";

// export default function AboutSection() {
//   const sections = [
//     {
//       title: "About Us",
//       icon: <Info size={20} />,
//       content:
//         "Every item a guest touches — a bar of soap, a toothbrush, a pair of slippers — contributes to the overall experience. Raysosa Resources Limited was founded to partner with hotels by supplying thoughtfully designed amenities that are stylish, consistent, and memorable. We're not just suppliers — we're experience enablers.",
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
//         "Every Guest Touchpoint Matters. Raysosa Resources Limited was founded on the belief that hospitality is a story told through details. Every item a guest touches contributes to the overall experience.",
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
//     hidden: { opacity: 0, scale: 0.92 },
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
        
//         {/* Left side */}
//         <motion.div
//           className="md:w-1/2 flex flex-col gap-8 md:sticky md:top-24"
//           initial="hidden"
//           whileInView="show"
//           viewport={{ once: true, amount: 0.3 }}
//           variants={containerVariants}
//         >
//           <motion.h1
//             className="text-3xl md:text-4xl font-bold relative inline-block mb-4 text-gray-900"
//             variants={headingVariants}
//           >
//             Hospitality is a Story Told Through Details
//             <span className="absolute left-0 -bottom-2 w-24 h-1 bg-gradient-to-r from-blue-900 to-blue-700 rounded-full"></span>
//           </motion.h1>

//           <motion.div
//             className="rounded-xl overflow-hidden shadow-[0_8px_30px_rgba(0,0,0,0.12)]"
//             variants={imageVariants}
//           >
//             <img
//               src={aboutImage}
//               alt="About Raysosa"
//               className="h-[480px] w-full object-cover brightness-[0.95]"
//             />
//           </motion.div>
//         </motion.div>

//         {/* Right side */}
//         <motion.div
//           className="md:w-1/2 flex flex-col gap-14 relative"
//           initial="hidden"
//           whileInView="show"
//           viewport={{ once: true, amount: 0.3 }}
//           variants={containerVariants}
//         >
//           {/* Vertical line */}
//           <div className="absolute left-8 top-0 w-[3px] h-full bg-gradient-to-b from-blue-900 to-blue-700 rounded-full"></div>

//           {sections.map((section) => (
//             <motion.div
//               key={section.title}
//               className="flex items-start gap-6 relative z-10"
//               variants={itemVariants}
//             >
//               {/* Icon */}
//               <motion.div
//                 className="flex-shrink-0 p-4 rounded-full bg-white shadow-md 
//                 text-blue-900 ring-2 ring-blue-800/40"
//                 variants={iconVariants}
//               >
//                 {section.icon}
//               </motion.div>

//               {/* Pure text */}
//               <div>
//                 <h3 className="text-2xl font-semibold mb-2 text-gray-900">{section.title}</h3>
//                 <p className="text-gray-700 leading-relaxed">{section.content}</p>
//               </div>
//             </motion.div>
//           ))}
//         </motion.div>
//       </div>
//     </section>
//   );
// }




import { motion } from "framer-motion";
import { Info, Target, BookOpen } from "lucide-react"; 
import aboutImage from "../assets/images/story.jpg";

export default function AboutSection() {
  const sections = [
    {
      title: "About Us",
      icon: <Info size={20} />,
      content:
        "Every item a guest touches — a bar of soap, a toothbrush, a pair of slippers — contributes to the overall experience. Raysosa Resources Limited was founded to partner with hotels by supplying thoughtfully designed amenities that are stylish, consistent, and memorable. We're not just suppliers — we're experience enablers.",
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
        "Every Guest Touchpoint Matters. Raysosa Resources Limited was founded on the belief that hospitality is a story told through details. Every item a guest touches contributes to the overall experience.",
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
            className="text-3xl md:text-4xl font-bold relative inline-block mb-4 text-black"
            variants={headingVariants}
          >
            Hospitality is a Story Told Through Details
            <span className="absolute left-0 -bottom-2 w-24 h-1 bg-black rounded-full"></span>
          </motion.h1>

          <motion.div
            className="rounded-xl overflow-hidden shadow-[0_15px_50px_rgba(0,0,0,0.25)]"
            variants={imageVariants}
          >
            <img
              src={aboutImage}
              alt="About Raysosa"
              className="h-[480px] w-full object-cover brightness-[0.95]"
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
          {/* Vertical line */}
          <div className="absolute left-8 top-0 w-[2px] h-full bg-black/80"></div>

          {sections.map((section) => (
            <motion.div
              key={section.title}
              className="flex items-start gap-6 relative z-10"
              variants={itemVariants}
            >
              {/* ICON */}
              <motion.div
                className="flex-shrink-0 p-4 rounded-full bg-black text-white shadow-lg ring-1 ring-black/30"
                variants={iconVariants}
              >
                {section.icon}
              </motion.div>

              {/* TEXT */}
              <div>
                <h3 className="text-2xl font-semibold mb-2 text-black">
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
