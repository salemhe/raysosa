// import { useState, useEffect } from "react";
// import { motion } from "framer-motion";
// import { HiCheckCircle } from "react-icons/hi2";
// import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

// import bathImg from "../assets/images/logo.png";
// import inRoomImg from "../assets/images/story.jpg";
// import premiumImg from "../assets/images/main.png";
// import kitchenImg from "../assets/images/story.jpg";

// const products = [
//   {
//     title: "Bath & Body Amenities",
//     list: [
//       "Shampoo & Conditioner",
//       "Shower Gel & Body Lotion",
//       "Luxury Soap Bars",
//       "Custom Packaging",
//     ],
//     images: [bathImg, premiumImg, inRoomImg],
//   },
//   {
//     title: "In-Room Guest Essentials",
//     list: [
//       "Toothbrush & Vanity Kits",
//       "Slippers & Sewing Kits",
//       "Cotton Buds & Pads",
//       "Shoe Shine Mitts",
//     ],
//     images: [inRoomImg, bathImg, kitchenImg],
//   },
//   {
//     title: "Premium & Eco Collections",
//     list: [
//       "Eco-Friendly Packaging",
//       "Paraben-Free Products",
//       "Refillable Dispensers",
//       "Custom Branding",
//     ],
//     images: [premiumImg, bathImg, inRoomImg],
//   },
//   {
//     title: "Household & Kitchen Supplies",
//     list: [
//       "Kitchen Tools",
//       "Cleaning Essentials",
//       "Disposable Items",
//       "Restaurant Supplies",
//     ],
//     images: [kitchenImg, premiumImg, bathImg],
//   },
// ];

// export default function ProductRange() {
//   return (
//     <section 
//       className="relative w-full py-32 bg-gradient-to-br from-[#050B16] via-[#0A1A2F] to-[#0C2340] overflow-hidden"
//       // className="relative w-full py-32 bg-gray-200 overflow-hidden"
//     >

//       {/* Decorative glows */}
//       <div className="absolute top-[-120px] right-[-120px] w-[350px] h-[350px] bg-yellow-500/20 rounded-full blur-[120px]" />
//       <div className="absolute bottom-[-120px] left-[-120px] w-[350px] h-[350px] bg-blue-600/20 rounded-full blur-[120px]" />

//       <div className="max-w-7xl mx-auto px-6 relative z-10">

//         {/* Heading */}
//         <motion.div
//           initial={{ opacity: 0, y: 30 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.7 }}
//           viewport={{ once: true }}
//           className="text-center mb-20"
//         >
//           <h2 className="text-4xl lg:text-5xl font-bold text-white leading-tight">
//             Our <span className="text-yellow-500">Product Range</span>
//           </h2>
//           <p className="text-gray-400 mt-4 max-w-2xl mx-auto text-lg">
//             Premium hospitality supplies crafted to give your guests comfort, elegance, and unforgettable experiences.
//           </p>
//         </motion.div>

//         {/* UPDATED GRID: 2x2 on large screens ✅ */}
//         <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-2 gap-14">
//           {products.map((item, index) => (
//             <ProductCard key={index} item={item} index={index} />
//           ))}
//         </div>

//       </div>
//     </section>
//   );
// }

// function ProductCard({ item, index }) {
//   const [current, setCurrent] = useState(0);
//   const total = item.images.length;

//   // Auto slide
//   useEffect(() => {
//     const id = setInterval(() => {
//       setCurrent(i => (i + 1) % total);
//     }, 4000);
//     return () => clearInterval(id);
//   }, [total]);

//   const next = () => setCurrent(i => (i + 1) % total);
//   const prev = () => setCurrent(i => (i - 1 + total) % total);

//   return (
//     <motion.div
//       initial={{ opacity: 0, y: 40 }}
//       whileInView={{ opacity: 1, y: 0 }}
//       transition={{ duration: 0.6, delay: index * 0.15 }}
//       viewport={{ once: true }}
//       whileHover={{ y: -15 }}
//       className="group relative rounded-3xl overflow-hidden border border-white/10 backdrop-blur-xl bg-white/5 shadow-xl hover:shadow-yellow-500/20 transition-all duration-500"

//       // Bigger card height ✅
//       style={{ minHeight: "540px" }}
//     >

//       {/* Slider */}
//       <div className="relative h-[300px] overflow-hidden">
//         {item.images.map((image, i) => (
//           <img
//             key={i}
//             src={image}
//             alt={item.title}
//             className={`absolute inset-0 w-full h-full object-cover transition duration-700 ${
//               i === current ? "opacity-100 scale-105" : "opacity-0"
//             }`}
//           />
//         ))}

//         {/* Overlay */}
//         <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/40 to-transparent" />

//         {/* Arrows */}
//         <button
//           onClick={prev}
//           className="absolute top-1/2 left-3 -translate-y-1/2 bg-black/40 hover:bg-black/70 text-white p-2 rounded-full backdrop-blur"
//         >
//           <FiChevronLeft />
//         </button>
//         <button
//           onClick={next}
//           className="absolute top-1/2 right-3 -translate-y-1/2 bg-black/40 hover:bg-black/70 text-white p-2 rounded-full backdrop-blur"
//         >
//           <FiChevronRight />
//         </button>

//         {/* Bullets */}
//         <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2">
//           {item.images.map((_, i) => (
//             <button
//               key={i}
//               onClick={() => setCurrent(i)}
//               className={`w-2.5 h-2.5 rounded-full transition ${
//                 i === current ? "bg-yellow-400" : "bg-white/40"
//               }`}
//             />
//           ))}
//         </div>
//       </div>

//       {/* Content */}
//       <div className="p-7 text-white">
//         <h3 className="text-2xl font-semibold mb-5 tracking-wide">{item.title}</h3>

//         <ul className="space-y-3">
//           {item.list.map((point, i) => (
//             <li key={i} className="flex items-start gap-3 text-gray-300 text-base">
//               <HiCheckCircle className="text-yellow-400 mt-1" />
//               <span>{point}</span>
//             </li>
//           ))}
//         </ul>
//       </div>

//       {/* Border glow */}
//       <div className="absolute inset-0 rounded-3xl ring-1 ring-white/10 group-hover:ring-yellow-500/40 transition duration-500 pointer-events-none"></div>

//     </motion.div>
//   );
// }



// import { useState, useEffect, useRef } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import { 
//   HiCheckCircle, 
//   HiOutlineArrowRight,
//   HiOutlineShoppingBag,
//   HiOutlineSparkles
// } from "react-icons/hi2";
// import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

// // Mock images - replace with your actual imports
// import bathImg from "../assets/images/logo.png";
// import inRoomImg from "../assets/images/story.jpg";
// import premiumImg from "../assets/images/main.png";
// import kitchenImg from "../assets/images/story.jpg";

// const products = [
//   {
//     id: 1,
//     title: "Bath & Body Amenities",
//     description: "Luxury personal care products for premium hotel experiences",
//     list: [
//       "Shampoo & Conditioner",
//       "Shower Gel & Body Lotion",
//       "Luxury Soap Bars",
//       "Custom Packaging",
//       "Bath Salts & Oils",
//       "Dental Kits"
//     ],
//     images: [bathImg, premiumImg, inRoomImg],
//     category: "Personal Care",
//     color: "from-blue-500/20 to-cyan-500/20",
//     accentColor: "text-cyan-400"
//   },
//   {
//     id: 2,
//     title: "In-Room Guest Essentials",
//     description: "Everything guests need for a comfortable stay",
//     list: [
//       "Toothbrush & Vanity Kits",
//       "Slippers & Sewing Kits",
//       "Cotton Buds & Pads",
//       "Shoe Shine Mitts",
//       "Laundry Bags",
//       "Sleep Masks"
//     ],
//     images: [inRoomImg, bathImg, kitchenImg],
//     category: "Guest Comfort",
//     color: "from-emerald-500/20 to-green-500/20",
//     accentColor: "text-emerald-400"
//   },
//   {
//     id: 3,
//     title: "Premium & Eco Collections",
//     description: "Sustainable luxury products with minimal environmental impact",
//     list: [
//       "Eco-Friendly Packaging",
//       "Paraben-Free Products",
//       "Refillable Dispensers",
//       "Custom Branding",
//       "Organic Ingredients",
//       "Biodegradable Materials"
//     ],
//     images: [premiumImg, bathImg, inRoomImg],
//     category: "Sustainable",
//     color: "from-amber-500/20 to-yellow-500/20",
//     accentColor: "text-amber-400"
//   },
//   {
//     id: 4,
//     title: "Household & Kitchen Supplies",
//     description: "Professional-grade supplies for hotel operations",
//     list: [
//       "Kitchen Tools",
//       "Cleaning Essentials",
//       "Disposable Items",
//       "Restaurant Supplies",
//       "Storage Solutions",
//       "Tableware"
//     ],
//     images: [kitchenImg, premiumImg, bathImg],
//     category: "Operational",
//     color: "from-purple-500/20 to-pink-500/20",
//     accentColor: "text-purple-400"
//   },
// ];

// export default function ProductCatalog() {
//   const [activeCategory, setActiveCategory] = useState("all");
//   const [featuredProduct, setFeaturedProduct] = useState(0);
//   const [viewMode, setViewMode] = useState("grid"); // 'grid' or 'detail'

//   const filteredProducts = activeCategory === "all" 
//     ? products 
//     : products.filter(p => p.category.toLowerCase() === activeCategory);

//   // Rotate featured product
//   useEffect(() => {
//     const interval = setInterval(() => {
//       setFeaturedProduct((prev) => (prev + 1) % products.length);
//     }, 5000);
//     return () => clearInterval(interval);
//   }, []);

//   return (
//     <section className="relative w-full py-20 md:py-32 bg-gradient-to-br from-[#050B16] via-[#0A1A2F] to-[#0C2340] overflow-hidden">
//       {/* Animated background elements */}
//       <div className="absolute inset-0 overflow-hidden">
//         <div className="absolute top-1/4 -left-20 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl animate-pulse" />
//         <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl animate-pulse delay-1000" />
//         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl animate-pulse delay-500" />
//       </div>

//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
//         {/* Header Section */}
//         <motion.div
//           initial={{ opacity: 0, y: 30 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.7 }}
//           viewport={{ once: true }}
//           className="text-center mb-16"
//         >
//           <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-6">
//             <HiOutlineSparkles className="text-yellow-500" />
//             <span className="text-sm font-medium text-gray-300">Premium Catalog</span>
//           </div>
          
//           <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
//             Discover Our{" "}
//             <span className="relative inline-block">
//               <span className="relative z-10 bg-gradient-to-r from-cyan-400 to-yellow-400 bg-clip-text text-transparent">
//                 Premium Products
//               </span>
//               <motion.div 
//                 className="absolute bottom-0 left-0 w-full h-3 bg-yellow-500/20 rounded-full"
//                 initial={{ scaleX: 0 }}
//                 whileInView={{ scaleX: 1 }}
//                 transition={{ duration: 1, delay: 0.5 }}
//                 viewport={{ once: true }}
//               />
//             </span>
//           </h2>
          
//           <p className="text-gray-400 text-lg md:text-xl max-w-3xl mx-auto mb-10">
//             Elevate your hospitality experience with our curated collection of luxury amenities and essential supplies.
//           </p>

//           {/* Category Filters */}
//           <div className="flex flex-wrap justify-center gap-3 mb-12">
//             <button
//               onClick={() => setActiveCategory("all")}
//               className={`px-5 py-2.5 rounded-full font-medium transition-all duration-300 ${
//                 activeCategory === "all"
//                   ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/25"
//                   : "bg-white/5 text-gray-300 hover:bg-white/10 border border-white/10"
//               }`}
//             >
//               All Products
//             </button>
//             {Array.from(new Set(products.map(p => p.category))).map((category) => (
//               <button
//                 key={category}
//                 onClick={() => setActiveCategory(category.toLowerCase())}
//                 className={`px-5 py-2.5 rounded-full font-medium transition-all duration-300 ${
//                   activeCategory === category.toLowerCase()
//                     ? "bg-white/20 text-white shadow-lg"
//                     : "bg-white/5 text-gray-300 hover:bg-white/10 border border-white/10"
//                 }`}
//               >
//                 {category}
//               </button>
//             ))}
//           </div>

//           {/* View Toggle */}
//           <div className="flex justify-center gap-2 mb-8">
//             <button
//               onClick={() => setViewMode("grid")}
//               className={`p-3 rounded-xl transition-all ${viewMode === "grid" ? "bg-white/10 text-white" : "text-gray-400 hover:text-white"}`}
//             >
//               Grid View
//             </button>
//             <button
//               onClick={() => setViewMode("detail")}
//               className={`p-3 rounded-xl transition-all ${viewMode === "detail" ? "bg-white/10 text-white" : "text-gray-400 hover:text-white"}`}
//             >
//               Detailed View
//             </button>
//           </div>
//         </motion.div>

//         {/* Featured Product Preview */}
//         <AnimatePresence mode="wait">
//           <motion.div
//             key={featuredProduct}
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             exit={{ opacity: 0, y: -20 }}
//             transition={{ duration: 0.5 }}
//             className="relative rounded-3xl overflow-hidden mb-16 border border-white/10 backdrop-blur-xl bg-gradient-to-br from-white/5 to-white/[0.02]"
//           >
//             <div className="grid lg:grid-cols-2 gap-8 p-8">
//               <div className="relative h-64 lg:h-80 rounded-2xl overflow-hidden">
//                 <img
//                   src={products[featuredProduct].images[0]}
//                   alt={products[featuredProduct].title}
//                   className="absolute inset-0 w-full h-full object-cover"
//                 />
//                 <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent" />
//                 <div className="absolute bottom-4 left-4 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur text-sm font-medium text-white">
//                   Featured
//                 </div>
//               </div>
//               <div className="flex flex-col justify-center">
//                 <div className="inline-flex items-center gap-2 mb-4">
//                   <span className={`px-3 py-1 rounded-full text-sm font-medium ${products[featuredProduct].color.replace('from-', 'bg-').replace('/20', '/10')} ${products[featuredProduct].accentColor}`}>
//                     {products[featuredProduct].category}
//                   </span>
//                 </div>
//                 <h3 className="text-3xl font-bold text-white mb-3">
//                   {products[featuredProduct].title}
//                 </h3>
//                 <p className="text-gray-300 mb-6">
//                   {products[featuredProduct].description}
//                 </p>
//                 <button className="inline-flex items-center gap-2 w-fit px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-cyan-500/25 transition-all duration-300">
//                   <HiOutlineShoppingBag />
//                   View Collection
//                 </button>
//               </div>
//             </div>
//           </motion.div>
//         </AnimatePresence>

//         {/* Products Grid */}
//         {viewMode === "grid" ? (
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
//             {filteredProducts.map((product, index) => (
//               <ProductCard key={product.id} product={product} index={index} />
//             ))}
//           </div>
//         ) : (
//           <div className="space-y-8">
//             {filteredProducts.map((product, index) => (
//               <DetailedProductCard key={product.id} product={product} index={index} />
//             ))}
//           </div>
//         )}

//         {/* Call to Action */}
//         <motion.div
//           initial={{ opacity: 0, y: 30 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.7, delay: 0.3 }}
//           viewport={{ once: true }}
//           className="mt-20 text-center"
//         >
//           <div className="relative rounded-3xl overflow-hidden border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.02] p-8 md:p-12">
//             <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-purple-500/10" />
//             <div className="relative z-10">
//               <h3 className="text-3xl font-bold text-white mb-4">
//                 Ready to Elevate Your Hospitality?
//               </h3>
//               <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
//                 Get custom samples and pricing for your specific needs.
//               </p>
//               <button className="group inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-yellow-500 to-amber-600 text-white font-semibold rounded-xl hover:shadow-2xl hover:shadow-yellow-500/30 transition-all duration-300 transform hover:-translate-y-1">
//                 <span>Request Custom Quote</span>
//                 <HiOutlineArrowRight className="group-hover:translate-x-2 transition-transform" />
//               </button>
//             </div>
//           </div>
//         </motion.div>
//       </div>
//     </section>
//   );
// }

// function ProductCard({ product, index }) {
//   const [currentImage, setCurrentImage] = useState(0);

//   return (
//     <motion.div
//       initial={{ opacity: 0, y: 40 }}
//       whileInView={{ opacity: 1, y: 0 }}
//       transition={{ duration: 0.6, delay: index * 0.1 }}
//       viewport={{ once: true }}
//       whileHover={{ y: -8 }}
//       className="group relative rounded-2xl overflow-hidden border border-white/10 backdrop-blur-xl bg-gradient-to-b from-white/5 to-transparent hover:border-white/20 transition-all duration-500"
//     >
//       {/* Image Slider */}
//       <div className="relative h-56 overflow-hidden">
//         {product.images.map((image, i) => (
//           <img
//             key={i}
//             src={image}
//             alt={product.title}
//             className={`absolute inset-0 w-full h-full object-cover transition duration-500 ${
//               i === currentImage ? "opacity-100" : "opacity-0"
//             }`}
//           />
//         ))}
        
//         {/* Image Navigation */}
//         <div className="absolute bottom-4 right-4 flex gap-2">
//           {product.images.map((_, i) => (
//             <button
//               key={i}
//               onClick={(e) => {
//                 e.stopPropagation();
//                 setCurrentImage(i);
//               }}
//               className={`w-2 h-2 rounded-full transition-all ${
//                 i === currentImage 
//                   ? "bg-white w-6" 
//                   : "bg-white/40 hover:bg-white/60"
//               }`}
//             />
//           ))}
//         </div>

//         {/* Category Badge */}
//         <div className="absolute top-4 left-4">
//           <span className={`px-3 py-1 rounded-full text-xs font-semibold ${product.color.replace('from-', 'bg-').replace('/20', '/20')} ${product.accentColor}`}>
//             {product.category}
//           </span>
//         </div>

//         {/* Hover Overlay */}
//         <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
//       </div>

//       {/* Content */}
//       <div className="p-6">
//         <div className="flex items-start justify-between mb-4">
//           <div>
//             <h3 className="text-xl font-bold text-white mb-2 group-hover:text-cyan-300 transition-colors">
//               {product.title}
//             </h3>
//             <p className="text-gray-400 text-sm mb-4">
//               {product.description}
//             </p>
//           </div>
//           <button className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-white transition-colors">
//             <HiOutlineArrowRight className="text-lg" />
//           </button>
//         </div>

//         <ul className="space-y-2">
//           {product.list.slice(0, 3).map((item, i) => (
//             <li key={i} className="flex items-center gap-2 text-sm text-gray-300">
//               <HiCheckCircle className={`${product.accentColor} flex-shrink-0`} />
//               <span>{item}</span>
//             </li>
//           ))}
//           {product.list.length > 3 && (
//             <li className="text-sm text-gray-400 pl-6">
//               +{product.list.length - 3} more items
//             </li>
//           )}
//         </ul>
//       </div>

//       {/* Glow Effect */}
//       <div className="absolute inset-0 rounded-2xl ring-1 ring-white/5 group-hover:ring-white/20 transition-all duration-500 pointer-events-none" />
//     </motion.div>
//   );
// }

// function DetailedProductCard({ product, index }) {
//   const [currentImage, setCurrentImage] = useState(0);
//   const carouselRef = useRef(null);

//   const scroll = (direction) => {
//     if (carouselRef.current) {
//       const scrollAmount = 300;
//       carouselRef.current.scrollLeft += direction * scrollAmount;
//     }
//   };

//   return (
//     <motion.div
//       initial={{ opacity: 0, y: 40 }}
//       whileInView={{ opacity: 1, y: 0 }}
//       transition={{ duration: 0.6, delay: index * 0.1 }}
//       viewport={{ once: true }}
//       className="group rounded-2xl overflow-hidden border border-white/10 backdrop-blur-xl bg-gradient-to-b from-white/5 to-transparent"
//     >
//       <div className="grid lg:grid-cols-2 gap-8 p-8">
//         {/* Image Gallery */}
//         <div className="space-y-4">
//           <div className="relative h-64 rounded-xl overflow-hidden">
//             <img
//               src={product.images[currentImage]}
//               alt={product.title}
//               className="absolute inset-0 w-full h-full object-cover"
//             />
//             <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
            
//             {/* Navigation Buttons */}
//             <button
//               onClick={() => setCurrentImage(prev => (prev - 1 + product.images.length) % product.images.length)}
//               className="absolute left-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/50 hover:bg-black/70 text-white backdrop-blur"
//             >
//               <FiChevronLeft />
//             </button>
//             <button
//               onClick={() => setCurrentImage(prev => (prev + 1) % product.images.length)}
//               className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/50 hover:bg-black/70 text-white backdrop-blur"
//             >
//               <FiChevronRight />
//             </button>
//           </div>

//           {/* Thumbnail Carousel */}
//           <div className="relative">
//             <button
//               onClick={() => scroll(-1)}
//               className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 p-1.5 rounded-full bg-black/50 text-white"
//             >
//               <FiChevronLeft />
//             </button>
//             <div
//               ref={carouselRef}
//               className="flex gap-3 overflow-x-auto scrollbar-hide scroll-smooth px-1"
//             >
//               {product.images.map((img, i) => (
//                 <button
//                   key={i}
//                   onClick={() => setCurrentImage(i)}
//                   className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-all ${
//                     i === currentImage
//                       ? "border-cyan-400"
//                       : "border-transparent hover:border-white/30"
//                   }`}
//                 >
//                   <img
//                     src={img}
//                     alt={`${product.title} ${i + 1}`}
//                     className="w-full h-full object-cover"
//                   />
//                 </button>
//               ))}
//             </div>
//             <button
//               onClick={() => scroll(1)}
//               className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 p-1.5 rounded-full bg-black/50 text-white"
//             >
//               <FiChevronRight />
//             </button>
//           </div>
//         </div>

//         {/* Product Details */}
//         <div className="flex flex-col justify-center">
//           <div className="flex items-center justify-between mb-4">
//             <span className={`px-3 py-1 rounded-full text-sm font-medium ${product.color.replace('from-', 'bg-').replace('/20', '/10')} ${product.accentColor}`}>
//               {product.category}
//             </span>
//           </div>
          
//           <h3 className="text-2xl font-bold text-white mb-3">
//             {product.title}
//           </h3>
          
//           <p className="text-gray-300 mb-6">
//             {product.description}
//           </p>

//           <div className="mb-8">
//             <h4 className="text-lg font-semibold text-white mb-4">
//               Included in this collection:
//             </h4>
//             <div className="grid grid-cols-2 gap-3">
//               {product.list.map((item, i) => (
//                 <div key={i} className="flex items-center gap-2 p-2 rounded-lg bg-white/5">
//                   <HiCheckCircle className={`${product.accentColor} flex-shrink-0`} />
//                   <span className="text-sm text-gray-300">{item}</span>
//                 </div>
//               ))}
//             </div>
//           </div>

//           <div className="flex gap-3">
//             <button className="flex-1 px-4 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-cyan-500/25 transition-all duration-300">
//               Request Samples
//             </button>
//             <button className="px-4 py-3 border border-white/20 text-white rounded-xl hover:bg-white/10 transition-colors">
//               View Pricing
//             </button>
//           </div>
//         </div>
//       </div>
//     </motion.div>
//   );
// }



import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  HiCheckCircle,
  HiOutlineSparkles,
  HiOutlineOfficeBuilding,
  HiOutlineShieldCheck,
  HiOutlineCog
} from "react-icons/hi";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

// Mock images - replace with your actual imports
import bathImg from "../assets/images/logo.png";
import inRoomImg from "../assets/images/story.jpg";
import premiumImg from "../assets/images/main.png";
import kitchenImg from "../assets/images/story.jpg";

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
      "Bath Salts & Essential Oils",
      "Dental & Shaving Kits"
    ],
    images: [bathImg, premiumImg, inRoomImg, kitchenImg, bathImg, premiumImg],
    icon: HiOutlineSparkles,
    features: ["Custom Branding", "Bulk Orders", "Eco Options"]
  },
  {
    id: 2,
    title: "In-Room Guest Essentials",
    description: "Comprehensive guest supplies for complete room comfort",
    list: [
      "Premium Vanity & Dental Kits",
      "Comfort Slippers & Robes",
      "Cotton & Personal Care Items",
      "Shoe Care Accessories",
      "Laundry & Garment Bags",
      "Sleep Masks & Ear Plugs"
    ],
    images: [inRoomImg, bathImg, kitchenImg, premiumImg, inRoomImg, bathImg],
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
    images: [premiumImg, bathImg, inRoomImg, kitchenImg, premiumImg, bathImg],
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
    images: [kitchenImg, premiumImg, bathImg, inRoomImg, kitchenImg, premiumImg],
    icon: HiOutlineCog,
    features: ["Bulk Pricing", "Custom Sourcing", "Quality Assurance"]
  },
];

export default function ProductCatalog() {
  const [activeProduct, setActiveProduct] = useState(0);
  const [imageLoaded, setImageLoaded] = useState(false);

  // Rotate featured product
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveProduct((prev) => (prev + 1) % products.length);
      setImageLoaded(false);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative w-full py-20 md:py-32 bg-gradient-to-br from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section 1: Our Product Collections - Exactly as you liked it */}
        <div className="mb-24">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-4xl font-bold text-gray-900">Our Product Collections</h2>
              <p className="text-gray-600 mt-2 max-w-2xl">
                Premium amenities and supplies for discerning hospitality providers
              </p>
            </div>
            <div className="flex gap-2">
              <button 
                onClick={() => setActiveProduct(prev => (prev - 1 + products.length) % products.length)}
                className="p-3 rounded-lg border border-gray-300 hover:border-gray-400 transition-colors"
              >
                <FiChevronLeft className="text-gray-700" />
              </button>
              <button 
                onClick={() => setActiveProduct(prev => (prev + 1) % products.length)}
                className="p-3 rounded-lg border border-gray-300 hover:border-gray-400 transition-colors"
              >
                <FiChevronRight className="text-gray-700" />
              </button>
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeProduct}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.5 }}
              className="grid lg:grid-cols-2 gap-12 bg-white rounded-3xl border border-gray-200 p-8 shadow-lg"
            >
              {/* Left Column: Product Details */}
              <div className="space-y-8">
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-xl border border-gray-300">
                    {(() => {
                      const IconComponent = products[activeProduct].icon;
                      return <IconComponent className="text-2xl text-gray-700" />;
                    })()}
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900">
                      {products[activeProduct].title}
                    </h3>
                    <p className="text-gray-600 mt-2">
                      {products[activeProduct].description}
                    </p>
                  </div>
                </div>

                {/* Product Items Grid */}
                <div className="space-y-4">
                  <h4 className="text-lg font-semibold text-gray-900">Included in Collection:</h4>
                  <div className="grid grid-cols-2 gap-3">
                    {products[activeProduct].list.slice(0, 6).map((item, index) => (
                      <div key={index} className="flex items-center gap-3 p-3 rounded-lg border border-gray-200 hover:border-gray-300 transition-colors">
                        <HiCheckCircle className="text-gray-700 flex-shrink-0" />
                        <span className="text-gray-700 text-sm">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Features */}
                <div className="pt-6 border-t border-gray-200">
                  <div className="flex flex-wrap gap-2">
                    {products[activeProduct].features.map((feature, index) => (
                      <span key={index} className="px-3 py-1.5 bg-gray-100 text-gray-700 text-sm rounded-full border border-gray-300">
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Column: Enhanced Image Gallery with Multiple Images */}
              <div className="space-y-6">
                {/* Main Image with Swipe Controls */}
                <div className="relative h-80 rounded-2xl overflow-hidden border border-gray-300">
                  <ImageGallery 
                    images={products[activeProduct].images}
                    title={products[activeProduct].title}
                    onLoad={() => setImageLoaded(true)}
                  />
                  {!imageLoaded && (
                    <div className="absolute inset-0 bg-gray-200 animate-pulse" />
                  )}
                </div>
                
                {/* Product Navigation Dots */}
                <div className="flex justify-center space-x-2">
                  {products.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => {
                        setActiveProduct(index);
                        setImageLoaded(false);
                      }}
                      className={`w-2 h-2 rounded-full transition-all ${
                        index === activeProduct 
                          ? "bg-gray-900 w-8" 
                          : "bg-gray-400 hover:bg-gray-600"
                      }`}
                    />
                  ))}
                </div>

                {/* Image Thumbnails */}
                <div className="pt-4 border-t border-gray-200">
                  <h4 className="text-sm font-semibold text-gray-700 mb-3">Product Gallery:</h4>
                  <div className="grid grid-cols-3 gap-3">
                    {products[activeProduct].images.slice(0, 3).map((image, index) => (
                      <div 
                        key={index}
                        className="relative h-20 rounded-lg overflow-hidden border border-gray-300 cursor-pointer hover:border-gray-400 transition-colors"
                        onClick={() => {
                          // This would navigate to that specific image
                          // For now, it's just decorative
                        }}
                      >
                        <img
                          src={image}
                          alt={`${products[activeProduct].title} ${index + 1}`}
                          className="absolute inset-0 w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-black/0 hover:bg-black/10 transition-colors" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Section 2: Complete Product Portfolio */}
        <div className="pt-12 border-t border-gray-200">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Complete Product Portfolio
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Explore our full range of premium hotel amenities and supplies
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {products.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ImageGallery({ images, title, onLoad }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextImage = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <div className="relative w-full h-full">
      {/* Main Image */}
      <img
        src={images[currentIndex]}
        alt={`${title} - Image ${currentIndex + 1}`}
        className="absolute inset-0 w-full h-full object-cover"
        onLoad={onLoad}
      />
      
      {/* Navigation Arrows */}
      <button
        onClick={prevImage}
        className="absolute left-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/50 hover:bg-black/70 text-white backdrop-blur transition-all duration-300"
      >
        <FiChevronLeft className="text-xl" />
      </button>
      <button
        onClick={nextImage}
        className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/50 hover:bg-black/70 text-white backdrop-blur transition-all duration-300"
      >
        <FiChevronRight className="text-xl" />
      </button>
      
      {/* Image Counter */}
      <div className="absolute top-4 left-4 bg-black/50 backdrop-blur-sm text-white px-3 py-1 rounded-full text-sm font-medium">
        {currentIndex + 1} / {images.length}
      </div>
      
      {/* Navigation Dots */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
        {images.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`w-2 h-2 rounded-full transition-all ${
              index === currentIndex 
                ? "bg-white w-6" 
                : "bg-white/50 hover:bg-white/80"
            }`}
          />
        ))}
      </div>
    </div>
  );
}

function ProductCard({ product, index }) {
  const [currentImage, setCurrentImage] = useState(0);
  const IconComponent = product.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
      className="group bg-white rounded-2xl border border-gray-200 overflow-hidden hover:border-gray-300 transition-all duration-300 hover:shadow-xl"
    >
      {/* Image with Navigation */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={product.images[currentImage]}
          alt={product.title}
          className="absolute inset-0 w-full h-full object-cover"
        />
        
        {/* Navigation Dots */}
        <div className="absolute bottom-4 right-4 flex gap-2">
          {product.images.slice(0, 4).map((_, i) => (
            <button
              key={i}
              onClick={(e) => {
                e.stopPropagation();
                setCurrentImage(i);
              }}
              className={`w-2 h-2 rounded-full transition-all ${
                i === currentImage 
                  ? "bg-white w-6" 
                  : "bg-white/40 hover:bg-white/60"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="p-8">
        {/* Header */}
        <div className="flex items-start justify-between mb-6">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-xl border border-gray-300">
              <IconComponent className="text-2xl text-gray-700" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                {product.title}
              </h3>
              <p className="text-gray-600 text-sm">
                {product.description}
              </p>
            </div>
          </div>
        </div>

        {/* Product List */}
        <div className="space-y-3">
          {product.list.slice(0, 4).map((item, i) => (
            <div key={i} className="flex items-center gap-3">
              <HiCheckCircle className="text-gray-700 flex-shrink-0" />
              <span className="text-gray-700 text-sm">{item}</span>
            </div>
          ))}
        </div>

        {/* Features */}
        <div className="mt-6 pt-6 border-t border-gray-200">
          <div className="flex flex-wrap gap-2">
            {product.features.map((feature, i) => (
              <span key={i} className="px-3 py-1.5 bg-gray-100 text-gray-700 text-sm rounded-full border border-gray-300">
                {feature}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
