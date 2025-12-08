// import { useState } from "react";
// import { motion } from "framer-motion";
// import { 
//   HiCheckCircle,
//   HiOutlineSparkles,
//   HiOutlineOfficeBuilding,
//   HiOutlineShieldCheck,
//   HiOutlineCog
// } from "react-icons/hi";

// // Swiper imports for v10+
// import { Swiper, SwiperSlide } from "swiper/react";
// import "swiper/css";
// import "swiper/css/navigation";
// import "swiper/css/pagination";
// import { Navigation, Pagination } from "swiper/modules";

// // Images
// import bathImg from "../assets/images/logo.png";
// import inRoomImg from "../assets/images/story.jpg";
// import premiumImg from "../assets/images/main.png";
// import kitchenImg from "../assets/images/story.jpg";

// const products = [
//   {
//     id: 1,
//     title: "Bath & Body Amenities",
//     description: "Luxury personal care essentials for premium guest experiences",
//     list: [
//       "Premium Shampoo & Conditioner",
//       "Luxury Shower Gel & Body Lotion",
//       "Artisanal Soap Bars",
//       "Custom Branded Packaging",
//       "Bath Salts & Essential Oils",
//       "Dental & Shaving Kits"
//     ],
//     images: [bathImg, premiumImg, inRoomImg, kitchenImg],
//     icon: HiOutlineSparkles,
//     features: ["Custom Branding", "Bulk Orders", "Eco Options"]
//   },
//   {
//     id: 2,
//     title: "In-Room Guest Essentials",
//     description: "Comprehensive guest supplies for complete room comfort",
//     list: [
//       "Premium Vanity & Dental Kits",
//       "Comfort Slippers & Robes",
//       "Cotton & Personal Care Items",
//       "Shoe Care Accessories",
//       "Laundry & Garment Bags",
//       "Sleep Masks & Ear Plugs"
//     ],
//     images: [inRoomImg, bathImg, kitchenImg, premiumImg],
//     icon: HiOutlineOfficeBuilding,
//     features: ["24/7 Support", "Custom Kits", "Fast Delivery"]
//   },
//   {
//     id: 3,
//     title: "Premium & Eco Collections",
//     description: "Sustainable luxury products with responsible sourcing",
//     list: [
//       "Eco-Friendly Biodegradable Packaging",
//       "Paraben & Sulfate-Free Formulas",
//       "Refillable Dispenser Systems",
//       "Full Custom Branding",
//       "Organic & Natural Ingredients",
//       "Recyclable Materials"
//     ],
//     images: [premiumImg, bathImg, inRoomImg, kitchenImg],
//     icon: HiOutlineShieldCheck,
//     features: ["Certified Organic", "Carbon Neutral", "Sustainable"]
//   },
//   {
//     id: 4,
//     title: "Household & Operational Supplies",
//     description: "Professional-grade supplies for hotel operations",
//     list: [
//       "Commercial Kitchen Equipment",
//       "Cleaning & Sanitation Supplies",
//       "Disposable & Consumable Items",
//       "Restaurant & Dining Essentials",
//       "Storage & Organization Solutions",
//       "Professional Tableware"
//     ],
//     images: [kitchenImg, premiumImg, bathImg, inRoomImg],
//     icon: HiOutlineCog,
//     features: ["Bulk Pricing", "Custom Sourcing", "Quality Assurance"]
//   },
// ];

// export default function ProductCatalog() {
//   return (
//     <section className="relative w-full py-20 md:py-32 bg-gradient-to-br from-gray-50 to-white">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
//         {/* Section: Complete Product Portfolio */}
//         <div className="pt-12 border-t border-gray-200">
//           <div className="text-center mb-12">
//             <h2 className="text-4xl font-bold text-gray-900 mb-4">
//               Complete Product Portfolio
//             </h2>
//             <p className="text-gray-600 max-w-2xl mx-auto">
//               Explore our full range of premium hotel amenities and supplies
//             </p>
//           </div>

//           <div className="grid md:grid-cols-2 gap-8">
//             {products.map((product, index) => (
//               <ProductCard key={product.id} product={product} index={index} />
//             ))}
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

// // -------------------- PRODUCT CARD WITH SWIPER --------------------
// function ProductCard({ product, index }) {
//   const IconComponent = product.icon;

//   return (
//     <motion.div
//       initial={{ opacity: 0, y: 40 }}
//       whileInView={{ opacity: 1, y: 0 }}
//       transition={{ duration: 0.5, delay: index * 0.1 }}
//       viewport={{ once: true }}
//       className="group bg-white rounded-2xl border border-gray-200 overflow-hidden hover:border-gray-300 transition-all duration-300 hover:shadow-xl"
//     >
//       {/* Swiper Image Carousel */}
//       <Swiper
//         modules={[Navigation, Pagination]}
//         navigation
//         pagination={{ clickable: true }}
//         className="h-80 rounded-t-2xl"
//       >
//         {product.images.map((img, idx) => (
//           <SwiperSlide key={idx}>
//             <img
//               src={img}
//               alt={`${product.title} ${idx + 1}`}
//               className="w-full h-80 object-cover rounded-t-2xl"
//             />
//           </SwiperSlide>
//         ))}
//       </Swiper>

//       {/* Content */}
//       <div className="p-8">
//         <div className="flex items-start justify-between mb-6">
//           <div className="flex items-center gap-4">
//             <div className="p-3 rounded-xl border border-gray-300">
//               <IconComponent className="text-2xl text-gray-700" />
//             </div>
//             <div>
//               <h3 className="text-xl font-bold text-gray-900 mb-2">
//                 {product.title}
//               </h3>
//               <p className="text-gray-600 text-sm">{product.description}</p>
//             </div>
//           </div>
//         </div>

//         {/* Product List */}
//         <div className="space-y-3">
//           {product.list.slice(0, 4).map((item, i) => (
//             <div key={i} className="flex items-center gap-3">
//               <HiCheckCircle className="text-gray-700 flex-shrink-0" />
//               <span className="text-gray-700 text-sm">{item}</span>
//             </div>
//           ))}
//         </div>

//         {/* Features */}
//         <div className="mt-6 pt-6 border-t border-gray-200">
//           <div className="flex flex-wrap gap-2">
//             {product.features.map((feature, i) => (
//               <span key={i} className="px-3 py-1.5 bg-gray-100 text-gray-700 text-sm rounded-full border border-gray-300">
//                 {feature}
//               </span>
//             ))}
//           </div>
//         </div>
//       </div>
//     </motion.div>
//   );
// }



// import { useState } from "react";
// import { motion } from "framer-motion";
// import { 
//   HiCheckCircle,
//   HiOutlineSparkles,
//   HiOutlineOfficeBuilding,
//   HiOutlineShieldCheck,
//   HiOutlineCog
// } from "react-icons/hi";

// // Swiper imports
// import { Swiper, SwiperSlide } from "swiper/react";
// import "swiper/css";
// import "swiper/css/navigation";
// import "swiper/css/pagination";
// import { Navigation, Pagination } from "swiper/modules";

// // Images
// import bathImg from "../assets/images/logo.png";
// import inRoomImg from "../assets/images/story.jpg";
// import premiumImg from "../assets/images/main.png";
// import kitchenImg from "../assets/images/story.jpg";

// // GOLD + BLUE theme
// const gold = "text-[#C89D47]";
// const navy = "text-[#0A1A2F]";

// const products = [
//   {
//     id: 1,
//     title: "Bath & Body Amenities",
//     description: "Luxury personal care essentials for premium guest experiences",
//     list: [
//       "Premium Shampoo & Conditioner",
//       "Luxury Shower Gel & Body Lotion",
//       "Artisanal Soap Bars",
//       "Custom Branded Packaging",
//       "Dental & Shaving Kits"
//     ],
//     images: [bathImg, premiumImg, inRoomImg, kitchenImg],
//     icon: HiOutlineSparkles,
//     features: ["Custom Branding", "Bulk Orders", "Eco Options"]
//   },
//   {
//     id: 2,
//     title: "In-Room Guest Essentials",
//     description: "Comprehensive guest supplies for complete room comfort",
//     list: [
//       "Premium Vanity & Dental Kits",
//       "Comfort Slippers",
//       "Comfort Robes",
//       "Cotton & Personal Care Items",
//     ],
//     images: [inRoomImg, bathImg, kitchenImg, premiumImg],
//     icon: HiOutlineOfficeBuilding,
//     features: ["24/7 Support", "Custom Kits", "Fast Delivery"]
//   },
//   {
//     id: 3,
//     title: "Premium & Eco Collections",
//     description: "Sustainable luxury products with responsible sourcing",
//     list: [
//       "Eco-Friendly Biodegradable Packaging",
//       "Paraben & Sulfate-Free Formulas",
//       "Refillable Dispenser Systems",
//       "Full Custom Branding",
//       "Organic & Natural Ingredients",
//       "Recyclable Materials"
//     ],
//     images: [premiumImg, bathImg, inRoomImg, kitchenImg],
//     icon: HiOutlineShieldCheck,
//     features: ["Certified Organic", "Carbon Neutral", "Sustainable"]
//   },
//   {
//     id: 4,
//     title: "Household & Operational Supplies",
//     description: "Professional-grade supplies for hotel operations",
//     list: [
//       "Commercial Kitchen Equipment",
//       "Cleaning & Sanitation Supplies",
//       "Disposable & Consumable Items",
//       "Restaurant & Dining Essentials",
//       "Storage & Organization Solutions",
//       "Professional Tableware"
//     ],
//     images: [kitchenImg, premiumImg, bathImg, inRoomImg],
//     icon: HiOutlineCog,
//     features: ["Bulk Pricing", "Custom Sourcing", "Quality Assurance"]
//   },
// ];

// export default function ProductCatalog() {
//   return (
//     <section className="relative w-full py-20 md:py-32 bg-[#0A1A2F]/5">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
//         {/* Section: Complete Product Portfolio */}
//         <div className="pt-12 border-t border-[#d4af37]/40">
//           <div className="text-center mb-12">
//             <h2 className="text-4xl font-bold text-[#0A1A2F] mb-4">
//               Complete Product Portfolio
//             </h2>
//             <p className="text-[#0A1A2F]/70 max-w-2xl mx-auto">
//               Explore our full range of premium hotel amenities and supplies
//             </p>
//           </div>

//           <div className="grid md:grid-cols-2 gap-8">
//             {products.map((product, index) => (
//               <ProductCard key={product.id} product={product} index={index} />
//             ))}
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

// // -------------------- PRODUCT CARD WITH THEME --------------------
// function ProductCard({ product, index }) {
//   const IconComponent = product.icon;

//   return (
//     <motion.div
//       initial={{ opacity: 0, y: 40 }}
//       whileInView={{ opacity: 1, y: 0 }}
//       transition={{ duration: 0.5, delay: index * 0.1 }}
//       viewport={{ once: true }}
//       className="group bg-white rounded-2xl border border-[#0a1a3c]/30 overflow-hidden hover:border-[#0a1a3c]/60 transition-all duration-300 hover:shadow-[0_8px_24px_rgba(0,0,0,0.12)]"
//     >
//       {/* Swiper Image Carousel */}
//       <Swiper
//         modules={[Navigation, Pagination]}
//         navigation
//         pagination={{ clickable: true }}
//         className="h-80 rounded-t-2xl"
//       >
//         {product.images.map((img, idx) => (
//           <SwiperSlide key={idx}>
//             <img
//               src={img}
//               alt={`${product.title} ${idx + 1}`}
//               className="w-full h-80 object-cover rounded-t-2xl"
//             />
//           </SwiperSlide>
//         ))}
//       </Swiper>

//       {/* Content */}
//       <div className="p-8">
//         <div className="flex items-start justify-between mb-6">
//           <div className="flex items-center gap-4">
//             <div className="p-3 rounded-xl border border-[#C89D47]/40 bg-[#0a1a3c]">
//               <IconComponent className="text-2xl text-[#C89D47]" />
//             </div>
//             <div>
//               <h3 className="text-xl font-bold text-[#0A1A2F] mb-2">
//                 {product.title}
//               </h3>
//               <p className="text-[#0A1A2F]/70 text-sm">{product.description}</p>
//             </div>
//           </div>
//         </div>

//         {/* Product List */}
//         <div className="space-y-3">
//           {product.list.slice(0, 4).map((item, i) => (
//             <div key={i} className="flex items-center gap-3">
//               <HiCheckCircle className="text-[#0a1a3c] flex-shrink-0" />
//               <span className="text-[#0A1A2F] text-sm">{item}</span>
//             </div>
//           ))}
//         </div>

//         {/* Features */}
//         <div className="mt-6 pt-6 border-t border-[#0a1a3c]/30">
//           <div className="flex flex-wrap gap-2">
//             {product.features.map((feature, i) => (
//               <span
//                 key={i}
//                 className="px-3 py-1.5 bg-[#0A1A2F]/5 text-[#0A1A2F] text-sm rounded-full border border-[#0a1a3c]/40"
//               >
//                 {feature}
//               </span>
//             ))}
//           </div>
//         </div>
//       </div>
//     </motion.div>
//   );
// }








import { useState } from "react";
import { motion } from "framer-motion";
import { 
  HiCheckCircle,
  HiOutlineSparkles,
  HiOutlineOfficeBuilding,
  HiOutlineShieldCheck,
  HiOutlineCog
} from "react-icons/hi";

// Swiper imports
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Navigation, Pagination } from "swiper/modules";

// Bath & Body Amenities
import showergelImg from "../assets/images/shower-gel.jpg";
import shampooImg from "../assets/images/shampoo.jpg";
import barsoapImg from "../assets/images/bar-soap.jpg";
import productImg from "../assets/images/raysosa.jpg";
// import bathImg from "../assets/images/logo.png";

//In-Room Guest Essentials
import toothImg from "../assets/images/toothbrush.jpg";
import towelImg from "../assets/images/towel.jpg";
import shaveImg from "../assets/images/shave.jpg";
import pasteImg from "../assets/images/paste.jpg";

//Premium & Eco Collections
import kitchenImg from "../assets/images/story.jpg";
import mainImg from "../assets/images/story.jpg";

//Household & Operational Supplies
import finalImg from "../assets/images/final.jpg";



// GOLD + BLUE theme
const gold = "text-[#C89D47]";
const navy = "text-[#0A1A2F]";

// Products data
const products = [
  {
    id: 1,
    title: "Bath & Body Amenities",
    description: "Luxury personal care essentials for premium guest experiences",
    list: [
      "Premium Shampoo & Conditioner",
      "Luxury Shower Gel & Body Lotion",
      "Artisanal Soap Bars",
      "Custom Branded Packaging",
      "Dental & Shaving Kits"
    ],
    images: [showergelImg, shampooImg, barsoapImg, productImg],
    icon: HiOutlineSparkles,
    features: ["Custom Branding", "Bulk Orders", "Eco Options"]
  },
  {
    id: 2,
    title: "In-Room Guest Essentials",
    description: "Comprehensive guest supplies for complete room comfort",
    list: [
      "Premium Vanity & Dental Kits",
      "Comfort Slippers",
      "Comfort Robes",
      "Cotton & Personal Care Items",
    ],
    images: [toothImg, towelImg, shaveImg, pasteImg],
    icon: HiOutlineOfficeBuilding,
    features: ["24/7 Support", "Custom Kits", "Fast Delivery"]
  },
  {
    id: 3,
    title: "Premium & Eco Collections",
    description: "Sustainable luxury products with responsible sourcing",
    list: [
      "Eco-Friendly Biodegradable Packaging",
      "Paraben & Sulfate-Free Formulas",
      "Refillable Dispenser Systems",
      "Full Custom Branding",
      "Organic & Natural Ingredients",
      "Recyclable Materials"
    ],
    images: [mainImg, kitchenImg],
    icon: HiOutlineShieldCheck,
    features: ["Certified Organic", "Carbon Neutral", "Sustainable"]
  },
  {
    id: 4,
    title: "Household & Operational Supplies",
    description: "Professional-grade supplies for hotel operations",
    list: [
      "Commercial Kitchen Equipment",
      "Cleaning & Sanitation Supplies",
      "Disposable & Consumable Items",
      "Restaurant & Dining Essentials",
      "Storage & Organization Solutions",
      "Professional Tableware"
    ],
    images: [finalImg, kitchenImg],
    icon: HiOutlineCog,
    features: ["Bulk Pricing", "Custom Sourcing", "Quality Assurance"]
  },
];

// -------------------- COMPONENT --------------------
export default function ProductCatalog() {
  return (
    <section className="relative w-full py-20 md:py-32 bg-[#0A1A2F]/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section: Complete Product Portfolio */}
        <div className="pt-12 border-t border-[#d4af37]/40">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-[#0A1A2F] mb-4">
              Complete Product Portfolio
            </h2>
            <p className="text-[#0A1A2F]/70 max-w-2xl mx-auto">
              Explore our full range of premium hotel amenities and supplies
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {products.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>

          {/* -------------------- Product Specification Table -------------------- */}
          <div className="mt-16 overflow-x-auto">
            <h3 className="text-2xl font-bold text-[#0A1A2F] mb-6 text-center">
              Product Specifications
            </h3>
            <table className="w-full border border-[#0A1A2F]/30 rounded-xl text-left text-sm md:text-base">
              <thead className="bg-[#C89D47]/10 text-[#0A1A2F]">
                <tr>
                  <th className="px-4 py-3 border-b border-[#0A1A2F]/30">Items</th>
                  <th className="px-4 py-3 border-b border-[#0A1A2F]/30">Specification</th>
                  <th className="px-4 py-3 border-b border-[#0A1A2F]/30">Single Package Details</th>
                </tr>
              </thead>
              <tbody className="text-[#0A1A2F]">
                <tr className="hover:bg-[#C89D47]/10 transition-colors">
                  <td className="px-4 py-3 border-b border-[#0A1A2F]/30">Liquids</td>
                  <td className="px-4 py-3 border-b border-[#0A1A2F]/30">Liquid color and scent as your request</td>
                  <td className="px-4 py-3 border-b border-[#0A1A2F]/30">Bottle, tube, sachet</td>
                </tr>
                <tr className="hover:bg-[#C89D47]/10 transition-colors">
                  <td className="px-4 py-3 border-b border-[#0A1A2F]/30">Soap</td>
                  <td className="px-4 py-3 border-b border-[#0A1A2F]/30">Soap color and scent as your request</td>
                  <td className="px-4 py-3 border-b border-[#0A1A2F]/30">Pleat wrapped, paper wrapped, plastic bag, paper box, plastic box</td>
                </tr>
                <tr className="hover:bg-[#C89D47]/10 transition-colors">
                  <td className="px-4 py-3 border-b border-[#0A1A2F]/30">Volume</td>
                  <td className="px-4 py-3 border-b border-[#0A1A2F]/30">1ml x 30 pieces, packed with box</td>
                  <td className="px-4 py-3 border-b border-[#0A1A2F]/30">Printing box / environmental paper printing box / film</td>
                </tr>
                <tr className="hover:bg-[#C89D47]/10 transition-colors">
                  <td className="px-4 py-3 border-b border-[#0A1A2F]/30">Dental kit</td>
                  <td className="px-4 py-3 border-b border-[#0A1A2F]/30">Toothbrush & 5g/10g toothpaste</td>
                  <td className="px-4 py-3 border-b border-[#0A1A2F]/30">-</td>
                </tr>
                <tr className="hover:bg-[#C89D47]/10 transition-colors">
                  <td className="px-4 py-3 border-b border-[#0A1A2F]/30">Shaving kit</td>
                  <td className="px-4 py-3 border-b border-[#0A1A2F]/30">Razor & 10ml/15ml shaving cream</td>
                  <td className="px-4 py-3 border-b border-[#0A1A2F]/30">-</td>
                </tr>
                <tr className="hover:bg-[#C89D47]/10 transition-colors">
                  <td className="px-4 py-3 border-b border-[#0A1A2F]/30">Shower cap</td>
                  <td className="px-4 py-3 border-b border-[#0A1A2F]/30">Different color and thickness</td>
                  <td className="px-4 py-3 border-b border-[#0A1A2F]/30">-</td>
                </tr>
                <tr className="hover:bg-[#C89D47]/10 transition-colors">
                  <td className="px-4 py-3 border-b border-[#0A1A2F]/30">Comb</td>
                  <td className="px-4 py-3 border-b border-[#0A1A2F]/30">PP materials</td>
                  <td className="px-4 py-3 border-b border-[#0A1A2F]/30">-</td>
                </tr>
                <tr className="hover:bg-[#C89D47]/10 transition-colors">
                  <td className="px-4 py-3 border-b border-[#0A1A2F]/30">Sewing kit</td>
                  <td className="px-4 py-3 border-b border-[#0A1A2F]/30">6 color threads, 1 needle, 1 safe pin, 2 buttons</td>
                  <td className="px-4 py-3 border-b border-[#0A1A2F]/30">-</td>
                </tr>
                <tr className="hover:bg-[#C89D47]/10 transition-colors">
                  <td className="px-4 py-3 border-b border-[#0A1A2F]/30">Vanity kit</td>
                  <td className="px-4 py-3 border-b border-[#0A1A2F]/30">2 cotton balls, 1 nail file, 3 cotton pads, or any combination</td>
                  <td className="px-4 py-3 border-b border-[#0A1A2F]/30">-</td>
                </tr>
                <tr className="hover:bg-[#C89D47]/10 transition-colors">
                  <td className="px-4 py-3 border-b border-[#0A1A2F]/30">Slipper</td>
                  <td className="px-4 py-3 border-b border-[#0A1A2F]/30">Embroidery or printing logo, different materials and outsole</td>
                  <td className="px-4 py-3 border-b border-[#0A1A2F]/30">1 pair / opp bag</td>
                </tr>
                <tr className="hover:bg-[#C89D47]/10 transition-colors">
                  <td className="px-4 py-3 border-b border-[#0A1A2F]/30">Bottle's material / Tube's material</td>
                  <td className="px-4 py-3 border-b border-[#0A1A2F]/30">PVC, PE, PET, PETG</td>
                  <td className="px-4 py-3 border-b border-[#0A1A2F]/30">-</td>
                </tr>
                <tr className="hover:bg-[#C89D47]/10 transition-colors">
                  <td className="px-4 py-3 border-b border-[#0A1A2F]/30">Bottle's body / Tube's body</td>
                  <td className="px-4 py-3 border-b border-[#0A1A2F]/30">Matt, Shiny, Tinted finishing</td>
                  <td className="px-4 py-3 border-b border-[#0A1A2F]/30">-</td>
                </tr>
                <tr className="hover:bg-[#C89D47]/10 transition-colors">
                  <td className="px-4 py-3 border-b border-[#0A1A2F]/30">Bottle's style / Tube's style</td>
                  <td className="px-4 py-3 border-b border-[#0A1A2F]/30">You can choose the beauty bottle from our website or we can design beauty style bottles as your requirements</td>
                  <td className="px-4 py-3 border-b border-[#0A1A2F]/30">-</td>
                </tr>
                <tr className="hover:bg-[#C89D47]/10 transition-colors">
                  <td className="px-4 py-3 border-b border-[#0A1A2F]/30">Logo printing</td>
                  <td className="px-4 py-3 border-b border-[#0A1A2F]/30">Transfer, UV, Gold / Silver Hot stamping</td>
                  <td className="px-4 py-3 border-b border-[#0A1A2F]/30">-</td>
                </tr>
                <tr className="hover:bg-[#C89D47]/10 transition-colors">
                  <td className="px-4 py-3 border-b border-[#0A1A2F]/30">Volume</td>
                  <td className="px-4 py-3 border-b border-[#0A1A2F]/30">20~300ml</td>
                  <td className="px-4 py-3 border-b border-[#0A1A2F]/30">-</td>
                </tr>
                <tr className="hover:bg-[#C89D47]/10 transition-colors">
                  <td className="px-4 py-3 border-b border-[#0A1A2F]/30">Cap type</td>
                  <td className="px-4 py-3 border-b border-[#0A1A2F]/30">Screw, flip top, gold/silver mat, gold/silver shiny</td>
                  <td className="px-4 py-3 border-b border-[#0A1A2F]/30">-</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 text-center" colSpan={3}>
                    <a href="/" className="text-[#C89D47] hover:underline font-medium">
                      Get back to the homepage!
                    </a>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}

// -------------------- PRODUCT CARD --------------------
function ProductCard({ product, index }) {
  const IconComponent = product.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
      className="group bg-white rounded-2xl border border-[#0a1a3c]/30 overflow-hidden hover:border-[#0a1a3c]/60 transition-all duration-300 hover:shadow-[0_8px_24px_rgba(0,0,0,0.12)]"
    >
      {/* Swiper Image Carousel */}
      <Swiper
        modules={[Navigation, Pagination]}
        navigation
        pagination={{ clickable: true }}
        className="h-80 rounded-t-2xl"
      >
        {product.images.map((img, idx) => (
          <SwiperSlide key={idx}>
            <img
              src={img}
              alt={`${product.title} ${idx + 1}`}
              className="w-full h-80 object-cover rounded-t-2xl"
            />
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Content */}
      <div className="p-8">
        <div className="flex items-start justify-between mb-6">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-xl border border-[#C89D47]/40 bg-[#0a1a3c]">
              <IconComponent className="text-2xl text-[#C89D47]" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-[#0A1A2F] mb-2">{product.title}</h3>
              <p className="text-[#0A1A2F]/70 text-sm">{product.description}</p>
            </div>
          </div>
        </div>

        {/* Product List */}
        <div className="space-y-3">
          {product.list.slice(0, 4).map((item, i) => (
            <div key={i} className="flex items-center gap-3">
              <HiCheckCircle className="text-[#0a1a3c] flex-shrink-0" />
              <span className="text-[#0A1A2F] text-sm">{item}</span>
            </div>
          ))}
        </div>

        {/* Features */}
        <div className="mt-6 pt-6 border-t border-[#0a1a3c]/30">
          <div className="flex flex-wrap gap-2">
            {product.features.map((feature, i) => (
              <span
                key={i}
                className="px-3 py-1.5 bg-[#0A1A2F]/5 text-[#0A1A2F] text-sm rounded-full border border-[#0a1a3c]/40"
              >
                {feature}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
