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



// import { motion } from "framer-motion";

// const galleryImages = [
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
//     <section id="gallery" className="py-24 bg-white text-gray-900">
//       <div className="max-w-7xl mx-auto px-6">
//         {/* Section Heading */}
//         <motion.h2
//           className="text-4xl lg:text-5xl font-bold text-center mb-12"
//           initial={{ opacity: 0, y: 30 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.8 }}
//           viewport={{ once: true }}
//         >
//           Our Products Gallery
//         </motion.h2>

//         {/* Bento Grid */}
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 auto-rows-[180px] md:auto-rows-[220px] lg:auto-rows-[260px]">
//           {galleryImages.map((src, idx) => {
//             const isLarge = (idx + 1) % 5 === 0;

//             return (
//               <motion.div
//                 key={idx}
//                 className={`
//                   relative overflow-hidden rounded-2xl group
//                   ${isLarge ? "sm:col-span-2 sm:row-span-2 lg:col-span-2 lg:row-span-2" : ""}
//                   bg-gray-50 border border-gray-200 shadow-sm
//                 `}
//                 initial={{ opacity: 0, scale: 0.95 }}
//                 whileInView={{ opacity: 1, scale: 1 }}
//                 transition={{ duration: 0.6, delay: idx * 0.1 }}
//                 viewport={{ once: true }}
//               >
//                 <img
//                   src={src}
//                   alt={`Gallery image ${idx + 1}`}
//                   className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
//                 />
//                 {/* Subtle overlay on hover */}
//                 <div className="absolute inset-0 bg-white/10 group-hover:bg-white/20 transition-colors duration-500" />
//               </motion.div>
//             );
//           })}
//         </div>
//       </div>
//     </section>
//   );
// }

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

// ------------------- IMPORTS YOU PROVIDED -------------------
import showergelImg from "../assets/images/shower-gel.jpg";
import shampooImg from "../assets/images/shampoo.jpg";
import barsoapImg from "../assets/images/bar-soap.jpg";
import productImg from "../assets/images/raysosa.jpg";

// In-Room Guest Essentials
import toothImg from "../assets/images/toothbrush.jpg";
import towelImg from "../assets/images/towel.jpg";
import shaveImg from "../assets/images/shave.jpg";
import pasteImg from "../assets/images/paste.jpg";

// Premium & Eco Collections
import kitchenImg from "../assets/images/story.jpg";
import mainImg from "../assets/images/story.jpg";

// Household & Operational Supplies
import finalImg from "../assets/images/final.jpg";
// ------------------------------------------------------------

// Put all images in the bento grid
const galleryImages = [
  showergelImg,
  shampooImg,
  barsoapImg,
  productImg,
  toothImg,
  towelImg,
  shaveImg,
  pasteImg,
  kitchenImg,
  mainImg,
  finalImg,
];

export default function GallerySection() {
  const [selectedImage, setSelectedImage] = useState(null);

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

        {/* ---------------------- BENTO GRID ---------------------- */}
        <div className="
          grid grid-cols-1 
          sm:grid-cols-2 
          lg:grid-cols-4 
          gap-6 
          auto-rows-[180px] 
          md:auto-rows-[220px] 
          lg:auto-rows-[260px]
        ">
          {galleryImages.map((src, idx) => {
            const isLarge = (idx + 1) % 5 === 0; // keep your bento shape

            return (
              <motion.div
                key={idx}
                className={`
                  relative overflow-hidden rounded-2xl group cursor-pointer
                  bg-gray-50 border border-gray-200 shadow-sm
                  ${isLarge ? "sm:col-span-2 sm:row-span-2 lg:col-span-2 lg:row-span-2" : ""}
                `}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: idx * 0.05 }}
                viewport={{ once: true }}
                onClick={() => setSelectedImage(src)}
              >
                <img
                  src={src}
                  alt={`Gallery image ${idx + 1}`}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />

                {/* hover overlay */}
                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition duration-500"></div>
              </motion.div>
            );
          })}
        </div>

      </div>

      {/* ---------------------- LIGHTBOX ---------------------- */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            className="fixed inset-0 bg-black/80 flex items-center justify-center z-[100]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
          >
            <motion.img
              src={selectedImage}
              alt="Full view"
              className="max-w-[90%] max-h-[90%] object-contain rounded-xl"
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

