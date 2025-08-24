import { motion } from 'framer-motion'
import { ReactNode } from 'react'
import Tilt from 'react-parallax-tilt'

interface FeatureCardProps {
  icon: ReactNode
  title: string
  description: string
  index: number
}

const FeatureCard = ({ icon, title, description, index }: FeatureCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50, scale: 0.8 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true }}
      transition={{ 
        duration: 0.6, 
        delay: index * 0.15,
        type: "spring",
        stiffness: 100
      }}
      className="perspective-card"
    >
      <Tilt
        tiltMaxAngleX={10}
        tiltMaxAngleY={10}
        perspective={1000}
        transitionSpeed={1500}
        gyroscope={true}
      >
        <motion.div
          whileHover={{ 
            y: -10,
            boxShadow: "0 25px 50px rgba(124, 58, 237, 0.15)"
          }}
          className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 card-3d group overflow-hidden relative"
        >
          {/* Animated background gradient */}
          <div className="absolute inset-0 bg-gradient-to-br from-purple-50/50 via-transparent to-blue-50/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          
          {/* Glowing border effect */}
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-neural-purple via-neural-blue to-neural-cyan opacity-0 group-hover:opacity-20 blur-sm transition-opacity duration-300" />
          
          <div className="relative z-10">
            <motion.div 
              className="text-neural-purple mb-4 inline-block"
              whileHover={{ 
                scale: 1.1,
                rotate: 5,
                color: "#8b5cf6"
              }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              {icon}
            </motion.div>
            
            <motion.h3 
              className="text-xl font-semibold mb-2 text-gray-900 group-hover:text-neural-purple transition-colors duration-300"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 + 0.2 }}
            >
              {title}
            </motion.h3>
            
            <motion.p 
              className="text-apple-gray group-hover:text-gray-700 transition-colors duration-300"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 + 0.3 }}
            >
              {description}
            </motion.p>

            {/* Code-style accent */}
            <motion.div 
              className="absolute top-4 right-4 font-mono-code text-xs text-neural-purple/30 group-hover:text-neural-purple/60 transition-colors duration-300"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: index * 0.1 + 0.4 }}
            >
              {`0${index + 1}`}
            </motion.div>
          </div>
        </motion.div>
      </Tilt>
    </motion.div>
  )
}

export default FeatureCard