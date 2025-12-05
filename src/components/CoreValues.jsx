import { motion } from "framer-motion";
import { ShieldCheck, Handshake, BadgeCheck, Sparkles, Timer } from "lucide-react";

const values = [
  {
    icon: <ShieldCheck className="w-12 h-12 text-yellow-500" />,
    title: "Quality First",
    desc: "Every item we supply is selected to enhance comfort, safety, and refined guest experience.",
  },
  {
    icon: <Handshake className="w-12 h-12 text-yellow-500" />,
    title: "Partnership",
    desc: "We collaborate with hotels as trusted partners, providing consistent and dependable support.",
  },
  {
    icon: <BadgeCheck className="w-12 h-12 text-yellow-500" />,
    title: "Integrity",
    desc: "Honest communication and transparent pricing form the foundation of our service.",
  },
  {
    icon: <Sparkles className="w-12 h-12 text-yellow-500" />,
    title: "Innovation",
    desc: "Delivering modern, beautifully designed, and eco-conscious hotel amenities.",
  },
  {
    icon: <Timer className="w-12 h-12 text-yellow-500" />,
    title: "Service Agility",
    desc: "Fast responses, flexible request handling, and tailored support for every hospitality need.",
  },
];

export default function CoreValues() {
  return (
    <section className="w-full py-24 bg-[#0A1A2F]">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Title */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-semibold text-white tracking-wide">
            Our <span className="text-yellow-500">Core Values</span>
          </h2>
          <p className="text-gray-300 mt-3 max-w-2xl mx-auto">
            Principles that guide our commitment to exceptional hotel supply and guest satisfaction.
          </p>
        </div>

        {/* Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {values.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              viewport={{ once: true }}
              className="
                bg-gradient-to-br from-[#112233] to-[#0D1626]
                border border-yellow-600/30
                rounded-2xl p-8 
                hover:shadow-[0_0_25px_rgba(255,215,0,0.15)]
                transition-all duration-300
                flex flex-col
              "
            >
              {/* Icon */}
              <div className="mb-6">{item.icon}</div>

              {/* Title */}
              <h3 className="text-2xl font-semibold text-white mb-3 tracking-wide">
                {item.title}
              </h3>

              {/* Description */}
              <p className="text-gray-300 leading-relaxed">
                {item.desc}
              </p>

              {/* Gold Accent */}
              <div className="h-1 w-20 bg-gradient-to-r from-yellow-500 to-yellow-300 rounded-full mt-6"></div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
