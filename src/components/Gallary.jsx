// import { motion } from "framer-motion";

// const galleryImages = [
//   // Replace these URLs with your real product image URLs
//   "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80",
//   "https://images.unsplash.com/photo-1592194996308-7b43878e84a6?auto=format&fit=crop&w=800&q=80",
//   "https://images.unsplash.com/photo-1616627989405-179f8f795f78?auto=format&fit=crop&w=800&q=80",
//   "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=800&q=80",
//   "https://images.unsplash.com/photo-1578898881572-bf7c7dfbce10?auto=format&fit=crop&w=800&q=80",
//   "https://images.unsplash.com/photo-1598300057229-3a0f5f5ca0ee?auto=format&fit=crop&w=800&q=80",
//   "https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=800&q=80",
//   "https://images.unsplash.com/photo-1541534401786-b7fd6a9c5a2d?auto=format&fit=crop&w=800&q=80",
//   "https://images.unsplash.com/photo-1582719508461-905c673a1b65?auto=format&fit=crop&w=800&q=80",
//   "https://images.unsplash.com/photo-1592212874153-64bff346b77f?auto=format&fit=crop&w=800&q=80",
//   "https://images.unsplash.com/photo-1615874959478-1261df95b4b7?auto=format&fit=crop&w=800&q=80",
//   "https://images.unsplash.com/photo-1600585154343-cf5d1203131f?auto=format&fit=crop&w=800&q=80",
// ];

// export default function GallerySection() {
//   return (
//     <section id="gallery" className="py-24 bg-[#0A1A2F] text-white">
//       <div className="max-w-7xl mx-auto px-6">
//         <motion.h2
//           className="text-4xl lg:text-5xl font-bold text-center mb-12"
//           initial={{ opacity: 0, y: 30 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.8 }}
//           viewport={{ once: true }}
//         >
//           Our Products Gallery
//         </motion.h2>

//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 auto-rows-[180px] md:auto-rows-[220px] lg:auto-rows-[260px]">
//           {galleryImages.map((src, idx) => {
//             // For bento grid — let some items span more rows/cols
//             // Simple pattern: make every 5th image span 2 rows
//             const isLarge = (idx + 1) % 5 === 0;

//             return (
//               <motion.div
//                 key={idx}
//                 className={`
//                   relative overflow-hidden rounded-2xl group
//                   ${isLarge ? "sm:col-span-2 sm:row-span-2 lg:col-span-2 lg:row-span-2" : ""}
//                   bg-gray-800
//                 `}
//                 initial={{ opacity: 0, scale: 0.95 }}
//                 whileInView={{ opacity: 1, scale: 1 }}
//                 transition={{ duration: 0.6, delay: idx * 0.1 }}
//                 viewport={{ once: true }}
//               >
//                 <img
//                   src={src}
//                   alt={`Gallery image ${idx + 1}`}
//                   className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
//                 />
//                 <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors duration-500" />
//               </motion.div>
//             );
//           })}
//         </div>
//       </div>
//     </section>
//   );
// }



import { motion } from "framer-motion";

const galleryImages = [
  "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1592194996308-7b43878e84a6?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1616627989405-179f8f795f78?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1578898881572-bf7c7dfbce10?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1598300057229-3a0f5f5ca0ee?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1541534401786-b7fd6a9c5a2d?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1582719508461-905c673a1b65?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1592212874153-64bff346b77f?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1615874959478-1261df95b4b7?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1600585154343-cf5d1203131f?auto=format&fit=crop&w=800&q=80",
];

export default function GallerySection() {
  return (
    <section id="gallery" className="py-24 bg-white text-gray-900">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Heading */}
        <motion.h2
          className="text-4xl lg:text-5xl font-bold text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          Our Products Gallery
        </motion.h2>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 auto-rows-[180px] md:auto-rows-[220px] lg:auto-rows-[260px]">
          {galleryImages.map((src, idx) => {
            const isLarge = (idx + 1) % 5 === 0;

            return (
              <motion.div
                key={idx}
                className={`
                  relative overflow-hidden rounded-2xl group
                  ${isLarge ? "sm:col-span-2 sm:row-span-2 lg:col-span-2 lg:row-span-2" : ""}
                  bg-gray-50 border border-gray-200 shadow-sm
                `}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                viewport={{ once: true }}
              >
                <img
                  src={src}
                  alt={`Gallery image ${idx + 1}`}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                {/* Subtle overlay on hover */}
                <div className="absolute inset-0 bg-white/10 group-hover:bg-white/20 transition-colors duration-500" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

