// import { motion } from "framer-motion";
// import { 
//   HiOutlineMail,
//   HiOutlinePhone,
//   HiOutlineGlobe,
//   HiOutlineLocationMarker,
//   HiOutlineUser,
//   HiOutlineSparkles
// } from "react-icons/hi";

// export default function FounderContact() {
//   return (
//     <section className="relative w-full py-16 md:py-24 bg-gradient-to-br from-gray-50 to-white">
//       {/* Subtle grid pattern */}
//       <div className="absolute inset-0 opacity-[0.03]">
//         <div className="absolute inset-0 bg-[linear-gradient(to_right,#000_1px,transparent_1px),linear-gradient(to_bottom,#000_1px,transparent_1px)] bg-[size:3rem_3rem]" />
//       </div>

//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
//         <div className="grid lg:grid-cols-2 gap-12 md:gap-16">
//           {/* Founder's Note Section */}
//           <motion.div
//             initial={{ opacity: 0, x: -30 }}
//             whileInView={{ opacity: 1, x: 0 }}
//             transition={{ duration: 0.7 }}
//             viewport={{ once: true }}
//             className="space-y-8"
//           >
//             <div>
//               <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-gray-300 mb-6">
//                 <HiOutlineUser className="text-gray-700" />
//                 <span className="text-xs font-medium text-gray-700 uppercase tracking-wider">
//                   Founder's Note
//                 </span>
//               </div>
              
//               <div className="relative">
//                 {/* Quote marks */}
//                 <div className="absolute -top-6 -left-4">
//                   <svg className="w-12 h-12 text-gray-200" fill="currentColor" viewBox="0 0 24 24">
//                     <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
//                   </svg>
//                 </div>

//                 <div className="pt-8 pl-8">
//                   <p className="text-gray-700 text-lg md:text-xl leading-relaxed mb-8">
//                     "Having worked closely with the hospitality industry for several years, I launched Raysosa Resources Limited to fill a gap for personalized, quality-driven supply. Our goal is to earn your trust through consistent performance and become a valued partner in your hotel's journey."
//                   </p>
                  
//                   <div className="border-l-4 border-gray-300 pl-6 py-3">
//                     <div className="text-gray-900 font-bold text-lg">— [Your Name]</div>
//                     <div className="text-gray-600 text-sm uppercase tracking-wider">Founder & CEO</div>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             {/* Company Info */}
//             <div className="pt-8 border-t border-gray-200">
//               <div className="flex items-center gap-3 mb-6">
//                 <div className="p-2 rounded-lg border border-gray-300">
//                   <HiOutlineSparkles className="text-xl text-gray-700" />
//                 </div>
//                 <h3 className="text-xl font-bold text-gray-900">Raysosa Resources Limited</h3>
//               </div>
              
//               <p className="text-gray-600">
//                 Specializing in premium hotel amenities and supplies. Committed to excellence in quality, service, and partnership with hospitality providers.
//               </p>
//             </div>
//           </motion.div>

//           {/* Contact Section */}
//           <motion.div
//             initial={{ opacity: 0, x: 30 }}
//             whileInView={{ opacity: 1, x: 0 }}
//             transition={{ duration: 0.7, delay: 0.2 }}
//             viewport={{ once: true }}
//             className="space-y-8"
//           >
//             <div>
//               <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-gray-300 mb-6">
//                 <HiOutlineSparkles className="text-gray-700" />
//                 <span className="text-xs font-medium text-gray-700 uppercase tracking-wider">
//                   Get In Touch
//                 </span>
//               </div>
              
//               <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8">
//                 Ready to elevate your guest amenities?
//                 <span className="block text-gray-700 text-lg md:text-xl font-normal mt-2">
//                   Let's talk.
//                 </span>
//               </h2>
//             </div>

//             {/* Contact Card */}
//             <div className="bg-white rounded-2xl border border-gray-200 p-6 md:p-8 shadow-lg">
//               {/* Contact Person */}
//               <div className="mb-8 pb-8 border-b border-gray-200">
//                 <div className="flex items-center gap-4 mb-4">
//                   <div className="w-16 h-16 rounded-full bg-gradient-to-br from-gray-100 to-gray-200 border border-gray-300 flex items-center justify-center">
//                     <HiOutlineUser className="text-2xl text-gray-700" />
//                   </div>
//                   <div>
//                     <div className="text-gray-900 font-bold text-lg">[Your Name]</div>
//                     <div className="text-gray-600">Founder</div>
//                   </div>
//                 </div>
                
//                 <p className="text-gray-600 text-sm">
//                   Dedicated to understanding your unique needs and providing personalized solutions for your hotel's success.
//                 </p>
//               </div>

//               {/* Contact Details */}
//               <div className="space-y-6">
//                 <div className="flex items-start gap-4">
//                   <div className="p-2 rounded-lg border border-gray-300 bg-gray-50 mt-1">
//                     <HiOutlineMail className="text-lg text-gray-700" />
//                   </div>
//                   <div>
//                     <div className="text-xs uppercase tracking-wider text-gray-500 mb-1">Email</div>
//                     <div className="text-gray-900 font-medium">[your.email@company.com]</div>
//                   </div>
//                 </div>

//                 <div className="flex items-start gap-4">
//                   <div className="p-2 rounded-lg border border-gray-300 bg-gray-50 mt-1">
//                     <HiOutlinePhone className="text-lg text-gray-700" />
//                   </div>
//                   <div>
//                     <div className="text-xs uppercase tracking-wider text-gray-500 mb-1">Phone</div>
//                     <div className="text-gray-900 font-medium">[Your Phone Number]</div>
//                   </div>
//                 </div>

//                 <div className="flex items-start gap-4">
//                   <div className="p-2 rounded-lg border border-gray-300 bg-gray-50 mt-1">
//                     <HiOutlineGlobe className="text-lg text-gray-700" />
//                   </div>
//                   <div>
//                     <div className="text-xs uppercase tracking-wider text-gray-500 mb-1">Website</div>
//                     <div className="text-gray-900 font-medium">[Your Website URL]</div>
//                   </div>
//                 </div>

//                 <div className="flex items-start gap-4">
//                   <div className="p-2 rounded-lg border border-gray-300 bg-gray-50 mt-1">
//                     <HiOutlineLocationMarker className="text-lg text-gray-700" />
//                   </div>
//                   <div>
//                     <div className="text-xs uppercase tracking-wider text-gray-500 mb-1">Address</div>
//                     <div className="text-gray-900 font-medium">
//                       13A Niger Street, Parkview Estate
//                       <div className="text-gray-600">Ikoyi, Lagos State</div>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             {/* Partnership Note */}
//             <div className="pt-6 border-t border-gray-200">
//               <p className="text-gray-600 text-sm">
//                 We work with hotels of all sizes—from boutique properties to luxury resorts. 
//                 Schedule a consultation to discuss your specific requirements and discover 
//                 how we can enhance your guest experience.
//               </p>
//             </div>
//           </motion.div>
//         </div>

//         {/* Closing Statement */}
//         <motion.div
//           initial={{ opacity: 0, y: 30 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.7, delay: 0.4 }}
//           viewport={{ once: true }}
//           className="mt-16 pt-12 border-t border-gray-200"
//         >
//           <div className="max-w-3xl mx-auto text-center">
//             <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full border border-gray-300 bg-white mb-6">
//               <HiOutlineSparkles className="text-gray-700" />
//               <span className="text-sm font-medium text-gray-700">
//                 Excellence in Hospitality Supply
//               </span>
//             </div>
            
//             <p className="text-gray-600 text-lg leading-relaxed">
//               At Raysosa Resources Limited, we believe that exceptional guest experiences begin with quality amenities. 
//               Partner with us to provide your guests with products that reflect your commitment to excellence.
//             </p>
//           </div>
//         </motion.div>
//       </div>
//     </section>
//   );
// }


import { motion } from "framer-motion";
import { 
  HiOutlineMail,
  HiOutlinePhone,
  HiOutlineGlobe,
  HiOutlineLocationMarker,
  HiOutlineUser,
  HiOutlineSparkles
} from "react-icons/hi";

export default function FounderContact() {
  return (
    <section className="relative w-full py-16 md:py-24 bg-gradient-to-br from-white to-gray-50">
      {/* Subtle grid pattern */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#000_1px,transparent_1px),linear-gradient(to_bottom,#000_1px,transparent_1px)] bg-[size:3rem_3rem]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 md:gap-16">
          {/* Founder's Note Section */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#0a1a3c] mb-6">
                <HiOutlineUser className="text-[#0a1a3c]" />
                <span className="text-xs font-medium text-[#0a1a3c] uppercase tracking-wider">
                  Founder's Note
                </span>
              </div>
              
              <div className="relative">
                {/* Quote marks */}
                <div className="absolute -top-6 -left-4">
                  <svg className="w-12 h-12 text-gray-200" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                  </svg>
                </div>

                <div className="pt-8 pl-8">
                  <p className="text-[#0a1a3c] text-lg md:text-xl leading-relaxed mb-8">
                    "Having worked closely with the hospitality industry for several years, I launched Raysosa Resources Limited to fill a gap for personalized, quality-driven supply. Our goal is to earn your trust through consistent performance and become a valued partner in your hotel's journey."
                  </p>
                  
                  <div className="border-l-4 border-[#C89D47] pl-6 py-3">
                    <div className="text-[#0a1a3c] font-bold text-lg">— Mrs Peace Hamis</div>
                    <div className="text-[#0a1a3c] text-sm uppercase tracking-wider">CO-Founder & CEO</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Company Info */}
            <div className="pt-8 border-t border-[#0a1a3c]">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 rounded-lg border border-[#0a1a3c]">
                  <HiOutlineSparkles className="text-xl text-[#0a1a3c]" />
                </div>
                <h3 className="text-xl font-bold text-[#0a1a3c]">Raysosa Resources Limited</h3>
              </div>
              
              <p className="text-[#0a1a3c]">
                Specializing in premium hotel amenities and supplies. Committed to excellence in quality, service, and partnership with hospitality providers.
              </p>
            </div>
          </motion.div>

          {/* Contact Section */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#0a1a3c] mb-6">
                <HiOutlineSparkles className="text-[#0a1a3c]" />
                <span className="text-xs font-medium text-[#0a1a3c] uppercase tracking-wider">
                  Get In Touch
                </span>
              </div>
              
              <h2 className="text-2xl md:text-3xl font-bold text-[#0a1a3c] mb-8">
                Ready to elevate your guest amenities?
                <span className="block text-[#C89D47] text-lg md:text-xl font-normal mt-2">
                  Let's talk.
                </span>
              </h2>
            </div>

            {/* Contact Card */}
            <div className="bg-white rounded-2xl border border-[#0a1a3c] p-6 md:p-8 shadow-lg">
              {/* Contact Person */}
              <div className="mb-8 pb-8 border-b border-[#0a1a3c]">
                <div className="flex items-center gap-4 mb-4">
                  <div>
                    <div className="text-[#0a1a3c] font-bold text-lg">Mrs Peace Hamis</div>
                    <div className="text-[#0a1a3c]">Founder</div>
                  </div>
                </div>
                
                <p className="text-[#0a1a3c] text-sm">
                  Dedicated to understanding your unique needs and providing personalized solutions for your hotel's success.
                </p>
              </div>

              {/* Contact Details */}
              <div className="space-y-6">
                {[
                  { icon: HiOutlineMail, label: "Email", value: "raysosa2606@gmail.com", href: "mailto:raysosa2606@gmail.com"},
                  { icon: HiOutlinePhone, label: "Phone", value: "0703 445 1996 || 0803 721 7555", href: "tel:+2347034451996"},
                  { icon: HiOutlineGlobe, label: "Website", value: "https://raysosa.vercel.app", href: "https://raysosa.vercel.app"},
                  { icon: HiOutlineLocationMarker, label: "Address", value: "13A Niger Street, Parkview Estate, Ikoyi, Lagos State"},
                ].map((contact, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <div className="p-2 rounded-lg border border-[#0a1a3c] bg-[#C89D47]/10 mt-1">
                      <contact.icon className="text-lg text-[#0a1a3c]" />
                    </div>
                    <div>
                      <div className="text-xs uppercase tracking-wider text-[#0a1a3c]/70 mb-1">{contact.label}</div>
                      {contact.href ? (
                        <a
                          href={contact.href}
                          target={contact.label === "Website" ? "_blank" : "_self"}
                          rel="noopener noreferrer"
                          className="text-[#0a1a3c] font-medium hover:underline"
                        >
                          {contact.value}
                        </a>
                      ) : (
                        <div className="text-[#0a1a3c] font-medium">{contact.value}</div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Partnership Note */}
            <div className="pt-6 border-t border-[#0a1a3c]">
              <p className="text-[#0a1a3c] text-sm">
                We work with hotels of all sizes—from boutique properties to luxury resorts. 
                Schedule a consultation to discuss your specific requirements and discover 
                how we can enhance your guest experience.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Closing Statement */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-16 pt-12 border-t border-[#0a1a3c]"
        >
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full border border-[#0a1a3c] bg-white mb-6">
              <HiOutlineSparkles className="text-[#0a1a3c]" />
              <span className="text-sm font-medium text-[#0a1a3c]">
                Excellence in Hospitality Supply
              </span>
            </div>
            
            <p className="text-[#0a1a3c] text-lg leading-relaxed">
              At Raysosa Resources Limited, we believe that exceptional guest experiences begin with quality amenities. 
              Partner with us to provide your guests with products that reflect your commitment to excellence.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

