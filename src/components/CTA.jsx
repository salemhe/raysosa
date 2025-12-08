// import { useState } from "react";
// import { motion } from "framer-motion";
// import { 
//   HiOutlineCog,
//   HiOutlineCalendar,
//   HiOutlineTag,
//   HiOutlineClipboardCheck,
//   HiOutlineTruck,
//   HiOutlineUserCircle,
//   HiOutlineQuestionMarkCircle,
//   HiOutlineCheckCircle,
//   HiOutlineChatAlt2
// } from "react-icons/hi";

// export default function FAQServices() {
//   const [openFaq, setOpenFaq] = useState(null);

//   const faqs = [
//     {
//       question: "How long does mass production take?",
//       answer: "Production timelines vary based on quantity. For Minimum Order Quantities (MOQs), typical lead time is 7–15 days for delivery. We strongly recommend early consultation to ensure timely fulfillment of your specific requirements."
//     },
//     {
//       question: "Can we customize product logos, patterns, or packaging?",
//       answer: "Absolutely! Once your order meets our Minimum Order Quantity, we offer full customization capabilities including custom logos, branded packaging in your choice of colors and sizes, and specially curated sets for premium suites and room categories."
//     },
//     {
//       question: "What customization options do you provide?",
//       answer: "We offer comprehensive customization: Custom logos, bespoke packaging designs in various sizes and colors, tailored product sets for different room categories, professional labeling, and branding that aligns with your hotel's identity."
//     },
//     {
//       question: "Do you offer samples before bulk ordering?",
//       answer: "Yes, we provide tailored product samples as part of our consultation process. This allows you to experience quality firsthand and make informed decisions about materials, fragrances, and packaging."
//     },
//     {
//       question: "What is your Minimum Order Quantity (MOQ)?",
//       answer: "MOQs vary by product category and customization level. We work flexibly with hotels of all sizes—from boutique properties to large resorts. Contact us for specific MOQ details based on your requirements."
//     }
//   ];

//   const services = [
//     {
//       title: "Consultation & Planning",
//       description: "Understanding your brand, room categories, and guest demographics",
//       icon: HiOutlineChatAlt2,
//       details: [
//         "Brand identity analysis",
//         "Room category assessment",
//         "Guest demographic review",
//         "Product requirement mapping"
//       ]
//     },
//     {
//       title: "Sample Curation",
//       description: "Providing tailored product samples for evaluation",
//       icon: HiOutlineClipboardCheck,
//       details: [
//         "Tailored sample selection",
//         "Material and fragrance testing",
//         "Packaging mockups",
//         "Quality verification"
//       ]
//     },
//     {
//       title: "Customization & Branding",
//       description: "Professional label and packaging customization",
//       icon: HiOutlineTag,
//       details: [
//         "Custom logo application",
//         "Packaging design",
//         "Color matching",
//         "Brand consistency"
//       ]
//     },
//     {
//       title: "Reliable Logistics",
//       description: "Timely delivery and inventory management support",
//       icon: HiOutlineTruck,
//       details: [
//         "Scheduled deliveries",
//         "Inventory management",
//         "Supply chain coordination",
//         "Quality assurance"
//       ]
//     },
//     {
//       title: "Dedicated Account Management",
//       description: "One point of contact from start to finish",
//       icon: HiOutlineUserCircle,
//       details: [
//         "Personal account manager",
//         "Ongoing support",
//         "Regular updates",
//         "Strategic partnership"
//       ]
//     },
//     {
//       title: "Production & OEM/ODM",
//       description: "Custom manufacturing and bulk production",
//       icon: HiOutlineCog,
//       details: [
//         "Custom formulation",
//         "Bulk manufacturing",
//         "Quality control",
//         "Scalable production"
//       ]
//     }
//   ];

//   const commitmentPoints = [
//     {
//       icon: HiOutlineCheckCircle,
//       title: "End-to-End Support",
//       description: "Complete support from consultation to delivery"
//     },
//     {
//       icon: HiOutlineCalendar,
//       title: "Timely Delivery",
//       description: "7–15 day lead time for MOQ orders"
//     },
//     {
//       icon: HiOutlineCog,
//       title: "Flexible Customization",
//       description: "Full branding and packaging options"
//     },
//     {
//       icon: HiOutlineUserCircle,
//       title: "Partnership Approach",
//       description: "Working with you as an extension of your team"
//     }
//   ];

//   return (
//     <section className="relative w-full py-16 md:py-24 bg-white">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         {/* Header */}
//         <motion.div
//           initial={{ opacity: 0, y: 30 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.7 }}
//           viewport={{ once: true }}
//           className="text-center mb-12 md:mb-16"
//         >
//           <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-gray-300 mb-4 md:mb-6">
//             <HiOutlineQuestionMarkCircle className="text-gray-700" />
//             <span className="text-xs md:text-sm font-medium text-gray-700 uppercase tracking-wider">
//               Process & Partnership
//             </span>
//           </div>
          
//           <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-4 md:mb-6">
//             Your Questions,{" "}
//             <span className="text-gray-700">Our Commitment</span>
//           </h2>
          
//           <p className="text-gray-600 text-sm md:text-base lg:text-lg max-w-3xl mx-auto px-4">
//             From customization to delivery—everything you need to know about partnering with us for premium hotel amenities.
//           </p>
//         </motion.div>

//         <div className="grid lg:grid-cols-2 gap-8 md:gap-12 mb-12 md:mb-20">
//           {/* FAQ Section */}
//           <div className="border border-gray-200 rounded-2xl p-6 md:p-8 bg-gray-50">
//             <div className="flex items-center gap-3 mb-6 md:mb-8">
//               <div className="p-2 rounded-lg border border-gray-300 bg-white">
//                 <HiOutlineQuestionMarkCircle className="text-xl md:text-2xl text-gray-700" />
//               </div>
//               <h3 className="text-lg md:text-xl lg:text-2xl font-bold text-gray-900">
//                 Frequently Asked Questions
//               </h3>
//             </div>

//             <div className="space-y-2 md:space-y-4">
//               {faqs.map((faq, index) => (
//                 <motion.div
//                   key={index}
//                   initial={{ opacity: 0, y: 20 }}
//                   whileInView={{ opacity: 1, y: 0 }}
//                   transition={{ duration: 0.5, delay: index * 0.1 }}
//                   viewport={{ once: true }}
//                   className="border-b border-gray-200 last:border-0"
//                 >
//                   <div
//                     onClick={() => setOpenFaq(openFaq === index ? null : index)}
//                     className="w-full text-left py-4 md:py-5 flex items-center justify-between cursor-pointer group"
//                   >
//                     <span className="text-sm md:text-base lg:text-lg font-medium text-gray-900 group-hover:text-gray-700 transition-colors pr-4">
//                       {faq.question}
//                     </span>
//                     <div className={`transform transition-transform duration-300 flex-shrink-0 ${openFaq === index ? 'rotate-180' : ''}`}>
//                       <HiOutlineQuestionMarkCircle className="text-lg md:text-xl text-gray-500" />
//                     </div>
//                   </div>
                  
//                   <motion.div
//                     initial={false}
//                     animate={{ height: openFaq === index ? 'auto' : 0 }}
//                     transition={{ duration: 0.3 }}
//                     className="overflow-hidden"
//                   >
//                     <div className="pb-4 md:pb-5">
//                       <p className="text-gray-600 text-sm md:text-base leading-relaxed">
//                         {faq.answer}
//                       </p>
//                     </div>
//                   </motion.div>
//                 </motion.div>
//               ))}
//             </div>
//           </div>

//           {/* Our Commitment Section */}
//           <div className="space-y-6 md:space-y-8">
//             <div className="border border-gray-200 rounded-2xl p-6 md:p-8 bg-gray-50">
//               <div className="flex items-center gap-3 mb-6 md:mb-8">
//                 <div className="p-2 rounded-lg border border-gray-300 bg-white">
//                   <HiOutlineCheckCircle className="text-xl md:text-2xl text-gray-700" />
//                 </div>
//                 <h3 className="text-lg md:text-xl lg:text-2xl font-bold text-gray-900">
//                   Our Commitment to Service
//                 </h3>
//               </div>

//               <p className="text-gray-600 mb-6 md:mb-8 text-sm md:text-base">
//                 End-to-end support designed specifically for the hospitality industry. We partner with you to elevate every guest experience.
//               </p>

//               <div className="grid grid-cols-2 gap-3 md:gap-4">
//                 {commitmentPoints.map((point, index) => {
//                   const IconComponent = point.icon;
//                   return (
//                     <motion.div
//                       key={index}
//                       initial={{ opacity: 0, scale: 0.9 }}
//                       whileInView={{ opacity: 1, scale: 1 }}
//                       transition={{ duration: 0.5, delay: index * 0.1 }}
//                       viewport={{ once: true }}
//                       className="bg-white rounded-lg p-3 md:p-4 border border-gray-200"
//                     >
//                       <div className="flex items-center gap-2 md:gap-3 mb-2">
//                         <div className="p-1.5 md:p-2 rounded border border-gray-300">
//                           <IconComponent className="text-base md:text-lg text-gray-700" />
//                         </div>
//                         <h4 className="font-semibold text-gray-900 text-xs md:text-sm">
//                           {point.title}
//                         </h4>
//                       </div>
//                       <p className="text-gray-500 text-xs md:text-sm">
//                         {point.description}
//                       </p>
//                     </motion.div>
//                   );
//                 })}
//               </div>
//             </div>

//             {/* Production Timeline */}
//             <div className="border border-gray-200 rounded-2xl p-6 md:p-8 bg-gray-50">
//               <div className="flex items-center gap-3 mb-4 md:mb-6">
//                 <div className="p-2 rounded-lg border border-gray-300 bg-white">
//                   <HiOutlineCalendar className="text-xl md:text-2xl text-gray-700" />
//                 </div>
//                 <h3 className="text-lg md:text-xl font-bold text-gray-900">
//                   Production Timeline
//                 </h3>
//               </div>
              
//               <div className="space-y-3 md:space-y-4">
//                 <div className="flex items-center justify-between">
//                   <span className="text-gray-600 text-sm md:text-base">Minimum Order Quantity (MOQ)</span>
//                   <span className="text-gray-900 font-medium text-sm md:text-base">7–15 days</span>
//                 </div>
//                 <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
//                   <div className="h-full bg-gray-700 rounded-full" style={{ width: '100%' }} />
//                 </div>
//                 <p className="text-xs md:text-sm text-gray-500">
//                   *Timeline varies based on customization complexity and quantity. Early consultation recommended.
//                 </p>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Services Section */}
//         <motion.div
//           initial={{ opacity: 0, y: 40 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.7 }}
//           viewport={{ once: true }}
//           className="mb-12 md:mb-20"
//         >
//           <div className="text-center mb-8 md:mb-12">
//             <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3 md:mb-4">
//               End-to-End Service Journey
//             </h3>
//             <p className="text-gray-600 text-sm md:text-base max-w-2xl mx-auto px-4">
//               Our comprehensive support process ensures your hotel amenities reflect your brand's commitment to excellence
//             </p>
//           </div>

//           {/* Service Steps */}
//           <div className="relative">
//             {/* Connecting Line - Hidden on mobile, shown on larger screens */}
//             <div className="absolute left-0 right-0 top-12 h-0.5 bg-gray-200 hidden lg:block" />
            
//             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
//               {services.map((service, index) => {
//                 const IconComponent = service.icon;
//                 return (
//                   <motion.div
//                     key={index}
//                     initial={{ opacity: 0, y: 20 }}
//                     whileInView={{ opacity: 1, y: 0 }}
//                     transition={{ duration: 0.5, delay: index * 0.1 }}
//                     viewport={{ once: true }}
//                     className="relative"
//                   >
//                     <div className="bg-white rounded-xl border border-gray-200 p-6 md:p-8 h-full">
//                       {/* Step Number */}
//                       <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-6 h-6 md:w-8 md:h-8 rounded-full bg-white border-2 border-gray-300 flex items-center justify-center">
//                         <span className="text-gray-700 text-xs md:text-sm font-bold">{index + 1}</span>
//                       </div>
                      
//                       {/* Icon */}
//                       <div className="flex justify-center mb-4 md:mb-6">
//                         <div className="p-3 md:p-4 rounded-lg border border-gray-300">
//                           <IconComponent className="text-2xl md:text-3xl text-gray-700" />
//                         </div>
//                       </div>
                      
//                       {/* Content */}
//                       <div className="text-center">
//                         <h4 className="text-base md:text-lg lg:text-xl font-bold text-gray-900 mb-2 md:mb-3">
//                           {service.title}
//                         </h4>
//                         <p className="text-gray-600 text-sm md:text-base mb-4 md:mb-6">
//                           {service.description}
//                         </p>
                        
//                         <ul className="space-y-1.5 md:space-y-2">
//                           {service.details.map((detail, i) => (
//                             <li key={i} className="text-gray-500 text-xs md:text-sm flex items-center justify-center gap-2">
//                               <div className="w-1.5 h-1.5 rounded-full bg-gray-400" />
//                               {detail}
//                             </li>
//                           ))}
//                         </ul>
//                       </div>
//                     </div>
//                   </motion.div>
//                 );
//               })}
//             </div>
//           </div>
//         </motion.div>

//         {/* Customization Highlights */}
//         <motion.div
//           initial={{ opacity: 0, y: 40 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.7 }}
//           viewport={{ once: true }}
//           className="border border-gray-200 rounded-2xl p-6 md:p-8 lg:p-12 bg-gray-50"
//         >
//           <div className="text-center mb-6 md:mb-10">
//             <h3 className="text-xl md:text-2xl lg:text-3xl font-bold text-gray-900 mb-3 md:mb-4">
//               Complete Customization Options
//             </h3>
//             <p className="text-gray-600 text-sm md:text-base max-w-2xl mx-auto">
//               Tailor every aspect of your amenities to match your hotel's unique identity
//             </p>
//           </div>

//           <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mb-8 md:mb-12">
//             {[
//               {
//                 title: "Logo & Branding",
//                 items: ["Custom logos", "Brand colors", "Typography", "Brand guidelines"]
//               },
//               {
//                 title: "Packaging Design",
//                 items: ["Custom sizes", "Material selection", "Color schemes", "Finishing options"]
//               },
//               {
//                 title: "Product Sets",
//                 items: ["Suite collections", "Room categories", "Seasonal variations", "Guest types"]
//               }
//             ].map((category, index) => (
//               <div key={index} className="bg-white rounded-lg p-4 md:p-6 border border-gray-200">
//                 <h4 className="text-base md:text-lg font-semibold text-gray-900 mb-3 md:mb-4">
//                   {category.title}
//                 </h4>
//                 <ul className="space-y-2 md:space-y-3">
//                   {category.items.map((item, i) => (
//                     <li key={i} className="flex items-center gap-3 text-gray-600 text-sm md:text-base">
//                       <HiOutlineCheckCircle className="text-gray-500" />
//                       <span>{item}</span>
//                     </li>
//                   ))}
//                 </ul>
//               </div>
//             ))}
//           </div>

//           {/* Contact Information */}
//           <div className="text-center pt-6 md:pt-8 border-t border-gray-300">
//             <div className="flex items-center justify-center gap-3 mb-3">
//               <HiOutlineChatAlt2 className="text-gray-700 text-lg md:text-xl" />
//               {/* <p className="text-gray-700 text-sm md:text-base font-medium">
//                 Ready to create custom amenities that reflect your hotel's excellence?
//               </p> */}
//             </div>
//             {/* <div className="text-gray-600 text-xs md:text-sm">
//               Contact our hospitality specialists to begin your customization journey
//             </div> */}
//           </div>
//         </motion.div>
//       </div>
//     </section>
//   );
// }












// import { useState } from "react";
// import { motion } from "framer-motion";
// import { 
//   HiOutlineCog,
//   HiOutlineCalendar,
//   HiOutlineTag,
//   HiOutlineClipboardCheck,
//   HiOutlineTruck,
//   HiOutlineUserCircle,
//   HiOutlineQuestionMarkCircle,
//   HiOutlineCheckCircle,
//   HiOutlineChatAlt2
// } from "react-icons/hi";

// export default function FAQServices() {
//   const [openFaq, setOpenFaq] = useState(null);

//   const faqs = [
//     {
//       question: "How long does mass production take?",
//       answer: "Production timelines vary based on quantity. For Minimum Order Quantities (MOQs), typical lead time is 7–15 days for delivery. We strongly recommend early consultation to ensure timely fulfillment of your specific requirements."
//     },
//     {
//       question: "Can we customize product logos, patterns, or packaging?",
//       answer: "Absolutely! Once your order meets our Minimum Order Quantity, we offer full customization capabilities including custom logos, branded packaging in your choice of colors and sizes, and specially curated sets for premium suites and room categories."
//     },
//     {
//       question: "What customization options do you provide?",
//       answer: "We offer comprehensive customization: Custom logos, bespoke packaging designs in various sizes and colors, tailored product sets for different room categories, professional labeling, and branding that aligns with your hotel's identity."
//     },
//     {
//       question: "Do you offer samples before bulk ordering?",
//       answer: "Yes, we provide tailored product samples as part of our consultation process. This allows you to experience quality firsthand and make informed decisions about materials, fragrances, and packaging."
//     },
//     {
//       question: "What is your Minimum Order Quantity (MOQ)?",
//       answer: "MOQs vary by product category and customization level. We work flexibly with hotels of all sizes—from boutique properties to large resorts. Contact us for specific MOQ details based on your requirements."
//     }
//   ];

//   const services = [
//     {
//       title: "Consultation & Planning",
//       description: "Understanding your brand, room categories, and guest demographics",
//       icon: HiOutlineChatAlt2,
//       details: [
//         "Brand identity analysis",
//         "Room category assessment",
//         "Guest demographic review",
//         "Product requirement mapping"
//       ]
//     },
//     {
//       title: "Sample Curation",
//       description: "Providing tailored product samples for evaluation",
//       icon: HiOutlineClipboardCheck,
//       details: [
//         "Tailored sample selection",
//         "Material and fragrance testing",
//         "Packaging mockups",
//         "Quality verification"
//       ]
//     },
//     {
//       title: "Customization & Branding",
//       description: "Professional label and packaging customization",
//       icon: HiOutlineTag,
//       details: [
//         "Custom logo application",
//         "Packaging design",
//         "Color matching",
//         "Brand consistency"
//       ]
//     },
//     {
//       title: "Reliable Logistics",
//       description: "Timely delivery and inventory management support",
//       icon: HiOutlineTruck,
//       details: [
//         "Scheduled deliveries",
//         "Inventory management",
//         "Supply chain coordination",
//         "Quality assurance"
//       ]
//     },
//     {
//       title: "Dedicated Account Management",
//       description: "One point of contact from start to finish",
//       icon: HiOutlineUserCircle,
//       details: [
//         "Personal account manager",
//         "Ongoing support",
//         "Regular updates",
//         "Strategic partnership"
//       ]
//     },
//     {
//       title: "Production & OEM/ODM",
//       description: "Custom manufacturing and bulk production",
//       icon: HiOutlineCog,
//       details: [
//         "Custom formulation",
//         "Bulk manufacturing",
//         "Quality control",
//         "Scalable production"
//       ]
//     }
//   ];

//   const commitmentPoints = [
//     {
//       icon: HiOutlineCheckCircle,
//       title: "End-to-End Support",
//       description: "Complete support from consultation to delivery"
//     },
//     {
//       icon: HiOutlineCalendar,
//       title: "Timely Delivery",
//       description: "15–21 day lead time for MOQ orders"
//     },
//     {
//       icon: HiOutlineCog,
//       title: "Flexible Customization",
//       description: "Full branding and packaging options"
//     },
//     {
//       icon: HiOutlineUserCircle,
//       title: "Partnership Approach",
//       description: "Working with you as an extension of your team"
//     }
//   ];

//   return (
//     <section className="relative w-full py-16 md:py-24 bg-white">
//       {/* Subtle grid pattern in light black */}
//       <div className="absolute inset-0 opacity-[0.03]">
//         <div className="absolute inset-0 bg-[linear-gradient(to_right,#000_1px,transparent_1px),linear-gradient(to_bottom,#000_1px,transparent_1px)] bg-[size:3rem_3rem]" />
//       </div>

//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
//         {/* Header */}
//         <motion.div
//           initial={{ opacity: 0, y: 30 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.7 }}
//           viewport={{ once: true }}
//           className="text-center mb-12 md:mb-16"
//         >
//           <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#0a1a3c] mb-4 md:mb-6">
//             <HiOutlineQuestionMarkCircle className="text-gray-700" />
//             <span className="text-xs md:text-sm font-medium text-gray-700 uppercase tracking-wider">
//               Process & Partnership
//             </span>
//           </div>
          
//           <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-4 md:mb-6">
//             Your Questions,{" "}
//             <span className="text-gray-700">Our Commitment</span>
//           </h2>
          
//           <p className="text-gray-600 text-sm md:text-base lg:text-lg max-w-3xl mx-auto px-4">
//             From customization to delivery—everything you need to know about partnering with us for premium hotel amenities.
//           </p>
//         </motion.div>

//         <div className="grid lg:grid-cols-2 gap-8 md:gap-12 mb-12 md:mb-20">
//           {/* FAQ Section */}
//           <div className="border border-[#0a1a3c] rounded-2xl p-6 md:p-8 bg-gray-50">
//             <div className="flex items-center gap-3 mb-6 md:mb-8">
//               <div className="p-2 rounded-lg border border-[#0a1a3c] bg-white">
//                 <HiOutlineQuestionMarkCircle className="text-xl md:text-2xl text-gray-700" />
//               </div>
//               <h3 className="text-lg md:text-xl lg:text-2xl font-bold text-gray-900">
//                 Frequently Asked Questions
//               </h3>
//             </div>

//             <div className="space-y-2 md:space-y-4">
//               {faqs.map((faq, index) => (
//                 <motion.div
//                   key={index}
//                   initial={{ opacity: 0, y: 20 }}
//                   whileInView={{ opacity: 1, y: 0 }}
//                   transition={{ duration: 0.5, delay: index * 0.1 }}
//                   viewport={{ once: true }}
//                   className="border-b border-gray-200 last:border-0"
//                 >
//                   <div
//                     onClick={() => setOpenFaq(openFaq === index ? null : index)}
//                     className="w-full text-left py-4 md:py-5 flex items-center justify-between cursor-pointer group"
//                   >
//                     <span className="text-sm md:text-base lg:text-lg font-medium text-gray-900 group-hover:text-gray-700 transition-colors pr-4">
//                       {faq.question}
//                     </span>
//                     <div className={`transform transition-transform duration-300 flex-shrink-0 ${openFaq === index ? 'rotate-180' : ''}`}>
//                       <HiOutlineQuestionMarkCircle className="text-lg md:text-xl text-gray-500" />
//                     </div>
//                   </div>
                  
//                   <motion.div
//                     initial={false}
//                     animate={{ height: openFaq === index ? 'auto' : 0 }}
//                     transition={{ duration: 0.3 }}
//                     className="overflow-hidden"
//                   >
//                     <div className="pb-4 md:pb-5">
//                       <p className="text-gray-600 text-sm md:text-base leading-relaxed">
//                         {faq.answer}
//                       </p>
//                     </div>
//                   </motion.div>
//                 </motion.div>
//               ))}
//             </div>
//           </div>

//           {/* Our Commitment Section */}
//           <div className="space-y-6 md:space-y-8">
//             <div className="border border-[#0a1a3c] rounded-2xl p-6 md:p-8 bg-gray-50">
//               <div className="flex items-center gap-3 mb-6 md:mb-8">
//                 <div className="p-2 rounded-lg border border-[#0a1a3c] bg-white">
//                   <HiOutlineCheckCircle className="text-xl md:text-2xl text-[#0a1a3c]" />
//                 </div>
//                 <h3 className="text-lg md:text-xl lg:text-2xl font-bold text-gray-900">
//                   Our Commitment to Service
//                 </h3>
//               </div>

//               <p className="text-gray-600 mb-6 md:mb-8 text-sm md:text-base">
//                 End-to-end support designed specifically for the hospitality industry. We partner with you to elevate every guest experience.
//               </p>

//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
//                 {commitmentPoints.map((point, index) => {
//                   const IconComponent = point.icon;
//                   return (
//                     <motion.div
//                       key={index}
//                       initial={{ opacity: 0, scale: 0.9 }}
//                       whileInView={{ opacity: 1, scale: 1 }}
//                       transition={{ duration: 0.5, delay: index * 0.1 }}
//                       viewport={{ once: true }}
//                       className="bg-white rounded-lg p-3 md:p-4 border border-[#0a1a3c]"
//                     >
//                       <div className="flex items-center gap-2 md:gap-3 mb-2">
//                         <div className="p-1.5 md:p-2 rounded border border-gray-300">
//                           <IconComponent className="text-base md:text-lg text-gray-700" />
//                         </div>
//                         <h4 className="font-semibold text-gray-900 text-xs md:text-sm">
//                           {point.title}
//                         </h4>
//                       </div>
//                       <p className="text-gray-500 text-xs md:text-sm">
//                         {point.description}
//                       </p>
//                     </motion.div>
//                   );
//                 })}
//               </div>
//             </div>

//             {/* Production Timeline */}
//             <div className="border border-[#0a1a3c] rounded-2xl p-6 md:p-8 bg-gray-50">
//               <div className="flex items-center gap-3 mb-4 md:mb-6">
//                 <div className="p-2 rounded-lg border border-[#0a1a3c] bg-white">
//                   <HiOutlineCalendar className="text-xl md:text-2xl text-gray-700" />
//                 </div>
//                 <h3 className="text-lg md:text-xl font-bold text-gray-900">
//                   Production Timeline
//                 </h3>
//               </div>
              
//               <div className="space-y-3 md:space-y-4">
//                 <div className="flex items-center justify-between">
//                   <span className="text-gray-600 text-sm md:text-base">Minimum Order Quantity (MOQ)</span>
//                   <span className="text-gray-900 font-medium text-sm md:text-base">15–21 days</span>
//                 </div>
//                 <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
//                   <div className="h-full bg-gray-700 rounded-full" style={{ width: '100%' }} />
//                 </div>
//                 <p className="text-xs md:text-sm text-gray-500">
//                   *Timeline varies based on customization complexity and quantity. Early consultation recommended.
//                 </p>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Services Section */}
//         <motion.div
//           initial={{ opacity: 0, y: 40 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.7 }}
//           viewport={{ once: true }}
//           className="mb-12 md:mb-20"
//         >
//           <div className="text-center mb-8 md:mb-12">
//             <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3 md:mb-4">
//               End-to-End Service Journey
//             </h3>
//             <p className="text-gray-600 text-sm md:text-base max-w-2xl mx-auto px-4">
//               Our comprehensive support process ensures your hotel amenities reflect your brand's commitment to excellence
//             </p>
//           </div>

//           {/* Service Steps */}
//           <div className="relative">
//             {/* Connecting Line - Hidden on mobile, shown on larger screens */}
//             <div className="absolute left-0 right-0 top-12 h-0.5 bg-[#C89D47] hidden lg:block" />
            
//             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
//               {services.map((service, index) => {
//                 const IconComponent = service.icon;
//                 return (
//                   <motion.div
//                     key={index}
//                     initial={{ opacity: 0, y: 20 }}
//                     whileInView={{ opacity: 1, y: 0 }}
//                     transition={{ duration: 0.5, delay: index * 0.1 }}
//                     viewport={{ once: true }}
//                     className="relative"
//                   >
//                     <div className="bg-white rounded-xl border border-gray-200 p-6 md:p-8 h-full">
//                       {/* Step Number */}
//                       <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-6 h-6 md:w-8 md:h-8 rounded-full bg-[#0a1a3c] border-2 border-white flex items-center justify-center">
//                         <span className="text-[#C89D47] text-xs md:text-sm font-bold">{index + 1}</span>
//                       </div>
                      
//                       {/* Icon */}
//                       <div className="flex justify-center mb-4 md:mb-6">
//                         <div className="p-3 md:p-4 rounded-lg border border-gray-300 bg-[#0a1a3c]">
//                           <IconComponent className="text-2xl md:text-3xl text-[#C89D47]" />
//                         </div>
//                       </div>
                      
//                       {/* Content */}
//                       <div className="text-center">
//                         <h4 className="text-base md:text-lg lg:text-xl font-bold text-gray-900 mb-2 md:mb-3">
//                           {service.title}
//                         </h4>
//                         <p className="text-gray-600 text-sm md:text-base mb-4 md:mb-6">
//                           {service.description}
//                         </p>
                        
//                         <ul className="space-y-1.5 md:space-y-2">
//                           {service.details.map((detail, i) => (
//                             <li key={i} className="text-gray-500 text-xs md:text-sm flex items-center justify-center gap-2">
//                               <div className="w-1.5 h-1.5 rounded-full bg-gray-400" />
//                               {detail}
//                             </li>
//                           ))}
//                         </ul>
//                       </div>
//                     </div>
//                   </motion.div>
//                 );
//               })}
//             </div>
//           </div>
//         </motion.div>

//         {/* Customization Highlights */}
//         <motion.div
//           initial={{ opacity: 0, y: 40 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.7 }}
//           viewport={{ once: true }}
//           className="border border-gray-200 rounded-2xl p-6 md:p-8 lg:p-12 bg-gray-50"
//         >
//           <div className="text-center mb-6 md:mb-10">
//             <h3 className="text-xl md:text-2xl lg:text-3xl font-bold text-gray-900 mb-3 md:mb-4">
//               Complete Customization Options
//             </h3>
//             <p className="text-gray-600 text-sm md:text-base max-w-2xl mx-auto">
//               Tailor every aspect of your amenities to match your hotel's unique identity
//             </p>
//           </div>

//           <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mb-8 md:mb-12">
//             {[
//               {
//                 title: "Logo & Branding",
//                 items: ["Custom logos", "Brand colors", "Typography", "Brand guidelines"]
//               },
//               {
//                 title: "Packaging Design",
//                 items: ["Custom sizes", "Material selection", "Color schemes", "Finishing options"]
//               },
//               {
//                 title: "Product Sets",
//                 items: ["Suite collections", "Room categories", "Seasonal variations", "Guest types"]
//               }
//             ].map((category, index) => (
//               <div key={index} className="bg-white rounded-lg p-4 md:p-6 border border-gray-200">
//                 <h4 className="text-base md:text-lg font-semibold text-gray-900 mb-3 md:mb-4">
//                   {category.title}
//                 </h4>
//                 <ul className="space-y-2 md:space-y-3">
//                   {category.items.map((item, i) => (
//                     <li key={i} className="flex items-center gap-3 text-gray-600 text-sm md:text-base">
//                       <HiOutlineCheckCircle className="text-gray-500" />
//                       <span>{item}</span>
//                     </li>
//                   ))}
//                 </ul>
//               </div>
//             ))}
//           </div>

//           {/* Contact Information */}
//           <div className="text-center pt-6 md:pt-8 border-t border-gray-300">
//             <div className="flex items-center justify-center gap-3 mb-3">
//               <HiOutlineChatAlt2 className="text-gray-700 text-lg md:text-xl" />
//               <p className="text-gray-700 text-sm md:text-base font-medium">
//                 Ready to create custom amenities that reflect your hotel's excellence?
//               </p>
//             </div>
//             <div className="text-gray-600 text-xs md:text-sm">
//               Contact our hospitality specialists to begin your customization journey
//             </div>
//           </div>
//         </motion.div>
//       </div>
//     </section>
//   );
// }


















import { useState } from "react";
import { motion } from "framer-motion";
import { 
  HiOutlineCog,
  HiOutlineCalendar,
  HiOutlineTag,
  HiOutlineClipboardCheck,
  HiOutlineTruck,
  HiOutlineUserCircle,
  HiOutlineQuestionMarkCircle,
  HiOutlineCheckCircle,
  HiOutlineChatAlt2
} from "react-icons/hi";

export default function FAQServices() {
  const [openFaq, setOpenFaq] = useState(null);

  const faqs = [
    {
      question: "How long does mass production take?",
      answer: "Production timelines vary based on quantity. For Minimum Order Quantities (MOQs), typical lead time is 7–15 days for delivery. We strongly recommend early consultation to ensure timely fulfillment of your specific requirements."
    },
    {
      question: "Can we customize product logos, patterns, or packaging?",
      answer: "Absolutely! Once your order meets our Minimum Order Quantity, we offer full customization capabilities including custom logos, branded packaging in your choice of colors and sizes, and specially curated sets for premium suites and room categories."
    },
    {
      question: "What customization options do you provide?",
      answer: "We offer comprehensive customization: Custom logos, bespoke packaging designs in various sizes and colors, tailored product sets for different room categories, professional labeling, and branding that aligns with your hotel's identity."
    },
    {
      question: "Do you offer samples before bulk ordering?",
      answer: "Yes, we provide tailored product samples as part of our consultation process. This allows you to experience quality firsthand and make informed decisions about materials, fragrances, and packaging."
    },
    {
      question: "What is your Minimum Order Quantity (MOQ)?",
      answer: "MOQs vary by product category and customization level. We work flexibly with hotels of all sizes—from boutique properties to large resorts. Contact us for specific MOQ details based on your requirements."
    }
  ];

  const services = [
    {
      title: "Consultation & Planning",
      description: "Understanding your brand, room categories, and guest demographics",
      icon: HiOutlineChatAlt2,
      details: [
        "Brand identity analysis",
        "Room category assessment",
        "Guest demographic review",
        "Product requirement mapping"
      ]
    },
    {
      title: "Sample Curation",
      description: "Providing tailored product samples for evaluation",
      icon: HiOutlineClipboardCheck,
      details: [
        "Tailored sample selection",
        "Material and fragrance testing",
        "Packaging mockups",
        "Quality verification"
      ]
    },
    {
      title: "Customization & Branding",
      description: "Professional label and packaging customization",
      icon: HiOutlineTag,
      details: [
        "Custom logo application",
        "Packaging design",
        "Color matching",
        "Brand consistency"
      ]
    },
    {
      title: "Reliable Logistics",
      description: "Timely delivery and inventory management support",
      icon: HiOutlineTruck,
      details: [
        "Scheduled deliveries",
        "Inventory management",
        "Supply chain coordination",
        "Quality assurance"
      ]
    },
    {
      title: "Dedicated Account Management",
      description: "One point of contact from start to finish",
      icon: HiOutlineUserCircle,
      details: [
        "Personal account manager",
        "Ongoing support",
        "Regular updates",
        "Strategic partnership"
      ]
    },
    {
      title: "Production & OEM/ODM",
      description: "Custom manufacturing and bulk production",
      icon: HiOutlineCog,
      details: [
        "Custom formulation",
        "Bulk manufacturing",
        "Quality control",
        "Scalable production"
      ]
    }
  ];

  const commitmentPoints = [
    {
      icon: HiOutlineCheckCircle,
      title: "End-to-End Support",
      description: "Complete support from consultation to delivery"
    },
    {
      icon: HiOutlineCalendar,
      title: "Timely Delivery",
      description: "15–21 day lead time for MOQ orders"
    },
    {
      icon: HiOutlineCog,
      title: "Flexible Customization",
      description: "Full branding and packaging options"
    },
    {
      icon: HiOutlineUserCircle,
      title: "Partnership Approach",
      description: "Working with you as an extension of your team"
    }
  ];

  return (
    <section className="relative w-full py-16 md:py-24 bg-white">
      <div className="absolute inset-0 opacity-[0.03]">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#0a1a3c_1px,transparent_1px),linear-gradient(to_bottom,#0a1a3c_1px,transparent_1px)] bg-[size:3rem_3rem]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center mb-12 md:mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#0a1a3c] mb-4 md:mb-6">
            <HiOutlineQuestionMarkCircle className="text-[#0a1a3c]" />
            <span className="text-xs md:text-sm font-medium text-[#0a1a3c] uppercase tracking-wider">
              Process & Partnership
            </span>
          </div>
          
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-[#0a1a3c] mb-4 md:mb-6">
            Your Questions,{" "}
            <span className="text-[#C89D47]">Our Commitment</span>
          </h2>
          
          <p className="text-[#0a1a3c] text-sm md:text-base lg:text-lg max-w-3xl mx-auto px-4">
            From customization to delivery—everything you need to know about partnering with us for premium hotel amenities.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 md:gap-12 mb-12 md:mb-20">
          {/* FAQ Section */}
          <div className="border border-[#0a1a3c] rounded-2xl p-6 md:p-8 bg-gray-50">
            <div className="flex items-center gap-3 mb-6 md:mb-8">
              <div className="p-2 rounded-lg border border-[#0a1a3c] bg-[#0a1a3c]">
                <HiOutlineQuestionMarkCircle className="text-xl md:text-2xl text-[#C89D47]" />
              </div>
              <h3 className="text-lg md:text-xl lg:text-2xl font-bold text-[#0a1a3c]">
                Frequently Asked Questions
              </h3>
            </div>

            <div className="space-y-2 md:space-y-4">
              {faqs.map((faq, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="border-b border-[#0a1a3c] last:border-0"
                >
                  <div
                    onClick={() => setOpenFaq(openFaq === index ? null : index)}
                    className="w-full text-left py-4 md:py-5 flex items-center justify-between cursor-pointer group"
                  >
                    <span className="text-sm md:text-base lg:text-lg font-medium text-[#0a1a3c] group-hover:text-[#C89D47] transition-colors pr-4">
                      {faq.question}
                    </span>
                    <div className={`transform transition-transform duration-300 flex-shrink-0 ${openFaq === index ? 'rotate-180' : ''}`}>
                      <HiOutlineQuestionMarkCircle className="text-lg md:text-xl text-[#C89D47]" />
                    </div>
                  </div>
                  
                  <motion.div
                    initial={false}
                    animate={{ height: openFaq === index ? 'auto' : 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="pb-4 md:pb-5">
                      <p className="text-[#0a1a3c] text-sm md:text-base leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Our Commitment Section */}
          <div className="space-y-6 md:space-y-8">
            <div className="border border-[#0a1a3c] rounded-2xl p-6 md:p-8 bg-gray-50">
              <div className="flex items-center gap-3 mb-6 md:mb-8">
                <div className="p-2 rounded-lg border border-[#0a1a3c] bg-[#0a1a3c]">
                  <HiOutlineCheckCircle className="text-xl md:text-2xl text-[#C89D47]" />
                </div>
                <h3 className="text-lg md:text-xl lg:text-2xl font-bold text-[#0a1a3c]">
                  Our Commitment to Service
                </h3>
              </div>

              <p className="text-[#0a1a3c] mb-6 md:mb-8 text-sm md:text-base">
                End-to-end support designed specifically for the hospitality industry. We partner with you to elevate every guest experience.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
                {commitmentPoints.map((point, index) => {
                  const IconComponent = point.icon;
                  return (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      viewport={{ once: true }}
                      className="bg-white rounded-lg p-3 md:p-4 border border-[#0a1a3c]"
                    >
                      <div className="flex items-center gap-2 md:gap-3 mb-2">
                        <div className="p-1.5 md:p-2 rounded border border-[#0a1a3c] bg-[#0a1a3c]">
                          <IconComponent className="text-base md:text-lg text-[#C89D47]" />
                        </div>
                        <h4 className="font-semibold text-[#0a1a3c] text-xs md:text-sm">
                          {point.title}
                        </h4>
                      </div>
                      <p className="text-[#0a1a3c] text-xs md:text-sm">
                        {point.description}
                      </p>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Services Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="mb-12 md:mb-20"
        >
          <div className="text-center mb-8 md:mb-12">
            <h3 className="text-2xl md:text-3xl font-bold text-[#0a1a3c] mb-3 md:mb-4">
              End-to-End Service Journey
            </h3>
            <p className="text-[#0a1a3c] text-sm md:text-base max-w-2xl mx-auto px-4">
              Our comprehensive support process ensures your hotel amenities reflect your brand's commitment to excellence
            </p>
          </div>

          <div className="relative">
            <div className="absolute left-0 right-0 top-12 h-0.5 bg-[#C89D47] hidden lg:block"/>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {services.map((service, index) => {
                const IconComponent = service.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="relative"
                  >
                    <div className="bg-white rounded-xl border border-[#0a1a3c] p-6 md:p-8 h-full">
                      <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-6 h-6 md:w-8 md:h-8 rounded-full bg-[#0a1a3c] border-2 border-white flex items-center justify-center">
                        <span className="text-[#C89D47] text-xs md:text-sm font-bold">{index + 1}</span>
                      </div>
                      
                      <div className="flex justify-center mb-4 md:mb-6">
                        <div className="p-3 md:p-4 rounded-lg border border-[#0a1a3c] bg-[#0a1a3c]">
                          <IconComponent className="text-2xl md:text-3xl text-[#C89D47]" />
                        </div>
                      </div>
                      
                      <div className="text-center">
                        <h4 className="text-base md:text-lg lg:text-xl font-bold text-[#0a1a3c] mb-2 md:mb-3">
                          {service.title}
                        </h4>
                        <p className="text-[#0a1a3c] text-sm md:text-base mb-4 md:mb-6">
                          {service.description}
                        </p>
                        
                        <ul className="space-y-1.5 md:space-y-2">
                          {service.details.map((detail, i) => (
                            <li key={i} className="text-[#0a1a3c] text-xs md:text-sm flex items-center justify-center gap-2">
                              <div className="w-1.5 h-1.5 rounded-full bg-[#C89D47]" />
                              {detail}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
