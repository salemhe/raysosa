// import { motion } from "framer-motion";
// import { User, Package, Clock, DollarSign, Repeat, CheckSquare, Truck } from "lucide-react";

// const features = [
//   { 
//     title: "Founder-led Service", 
//     desc: "Work directly with the decision-maker, ensuring personalized attention and fast decisions.", 
//     icon: <User className="w-8 h-8 transition-colors duration-300 group-hover:text-white text-black" /> 
//   },
//   { 
//     title: "Low MOQs", 
//     desc: "Ideal for boutique hotels or trial programs, minimizing risk and testing our quality.", 
//     icon: <Package className="w-8 h-8 transition-colors duration-300 group-hover:text-white text-black" /> 
//   },
//   { 
//     title: "Fast Turnaround", 
//     desc: "Orders delivered in 7–15 days depending on quantity, keeping your operations on schedule.", 
//     icon: <Clock className="w-8 h-8 transition-colors duration-300 group-hover:text-white text-black" /> 
//   },
//   { 
//     title: "Cost-effective Pricing", 
//     desc: "Lean operations and manufacturer relationships allow us to offer competitive, fair pricing.", 
//     icon: <DollarSign className="w-8 h-8 transition-colors duration-300 group-hover:text-white text-black" /> 
//   },
//   { 
//     title: "Highly Flexible", 
//     desc: "Quick adjustments and zero corporate bureaucracy make working with us effortless.", 
//     icon: <Repeat className="w-8 h-8 transition-colors duration-300 group-hover:text-white text-black" /> 
//   },
//   { 
//     title: "Sample Program", 
//     desc: "Try our products before committing, ensuring complete satisfaction and trust.", 
//     icon: <CheckSquare className="w-8 h-8 transition-colors duration-300 group-hover:text-white text-black" /> 
//   },
//   { 
//     title: "Consistent Supply", 
//     desc: "Reliable logistics, order tracking, and stock management guarantee uninterrupted service.", 
//     icon: <Truck className="w-8 h-8 transition-colors duration-300 group-hover:text-white text-black" /> 
//   },
// ];

// export default function BentoGrid() {
//   return (
//     <section className="relative w-full py-24 bg-white overflow-hidden">

//       {/* Grid Background */}
//       <div className="absolute inset-0 pointer-events-none">
//         <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
//           <defs>
//             <pattern id="grid-pattern" width="40" height="40" patternUnits="userSpaceOnUse">
//               <rect width="40" height="40" fill="#ffffff" />
//               <path d="M40 0 L0 0 0 40" fill="none" stroke="#e5e5e5" strokeWidth="1" />
//             </pattern>
//           </defs>
//           <rect width="100%" height="100%" fill="url(#grid-pattern)" />
//         </svg>
//       </div>

//       <div className="relative max-w-6xl mx-auto px-6 z-10">
//         <div className="text-center mb-12">
//           <h2 className="text-4xl font-semibold text-gray-900">
//             Why Partner With <span className="text-black">Us</span>
//           </h2>
//           <p className="text-gray-600 mt-3 max-w-2xl mx-auto">
//             Discover your competitive edge with our premium, reliable, and boutique-friendly hospitality services.
//           </p>
//         </div>

//         {/* Bento Grid */}
//         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 auto-rows-min">
//           {features.map((feature, idx) => (
//             <motion.div
//               key={idx}
//               className={`
//                 relative p-6 flex flex-col justify-start items-start 
//                 bg-white text-gray-900 rounded-3xl border border-gray-300
//                 hover:bg-black hover:text-white group
//                 transition-all duration-300 cursor-pointer
//                 ${idx % 3 === 0 ? "md:col-span-2 md:row-span-2" : "md:col-span-1 md:row-span-1"}
//               `}
//               initial={{ opacity: 0, y: 20 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.5, delay: idx * 0.1 }}
//               viewport={{ once: true }}
//             >
//               {/* Icon */}
//               <div className="mb-4">
//                 {feature.icon}
//               </div>

//               {/* Title */}
//               <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>

//               {/* Description */}
//               <p className="text-sm leading-relaxed">{feature.desc}</p>
//             </motion.div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }




import { motion } from "framer-motion";
import { User, Package, Clock, DollarSign, Repeat, CheckSquare, Truck } from "lucide-react";

const features = [
  { 
    title: "Founder-led Service", 
    desc: "Work directly with the decision-maker, ensuring personalized attention and fast decisions.", 
    icon: <User className="w-8 h-8 transition-colors duration-300 group-hover:text-white text-black" /> 
  },
  { 
    title: "Low MOQs", 
    desc: "Ideal for boutique hotels or trial programs, minimizing risk and testing our quality.", 
    icon: <Package className="w-8 h-8 transition-colors duration-300 group-hover:text-white text-black" /> 
  },
  { 
    title: "Fast Turnaround", 
    desc: "Orders delivered in 7–15 days depending on quantity, keeping your operations on schedule.", 
    icon: <Clock className="w-8 h-8 transition-colors duration-300 group-hover:text-white text-black" /> 
  },
  { 
    title: "Cost-effective Pricing", 
    desc: "Lean operations and manufacturer relationships allow us to offer competitive, fair pricing.", 
    icon: <DollarSign className="w-8 h-8 transition-colors duration-300 group-hover:text-white text-black" /> 
  },
  { 
    title: "Highly Flexible", 
    desc: "Quick adjustments and zero corporate bureaucracy make working with us effortless.", 
    icon: <Repeat className="w-8 h-8 transition-colors duration-300 group-hover:text-white text-black" /> 
  },
  { 
    title: "Sample Program", 
    desc: "Try our products before committing, ensuring complete satisfaction and trust.", 
    icon: <CheckSquare className="w-8 h-8 transition-colors duration-300 group-hover:text-white text-black" /> 
  },
  { 
    title: "Consistent Supply", 
    desc: "Reliable logistics, order tracking, and stock management guarantee uninterrupted service.", 
    icon: <Truck className="w-8 h-8 transition-colors duration-300 group-hover:text-white text-black" /> 
  },
];

export default function BentoGrid() {
  return (
    <section className="w-full py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-semibold text-gray-900">
            Why Partner With <span className="text-black">Us</span>
          </h2>
          <p className="text-gray-600 mt-3 max-w-2xl mx-auto">
            Discover your competitive edge with our premium, reliable, and boutique-friendly hospitality services.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 auto-rows-min">
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              className={`
                relative p-6 flex flex-col justify-start items-start 
                bg-white text-gray-900 rounded-3xl border border-gray-300
                hover:bg-black hover:text-white group
                transition-all duration-300 cursor-pointer
                ${idx % 3 === 0 ? "md:col-span-2 md:row-span-2" : "md:col-span-1 md:row-span-1"}
              `}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              viewport={{ once: true }}
            >
              {/* Icon */}
              <div className="mb-4">
                {feature.icon}
              </div>

              {/* Title */}
              <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>

              {/* Description */}
              <p className="text-sm leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
