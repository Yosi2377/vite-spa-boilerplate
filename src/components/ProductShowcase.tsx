import { motion, useScroll, useTransform } from 'framer-motion'
import { Headphones, Wifi, Battery, Cpu, Code2, Braces } from 'lucide-react'
import { useRef } from 'react'
import Tilt from 'react-parallax-tilt'

const ProductShowcase = () => {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  })
  
  const x = useTransform(scrollYProgress, [0, 1], ['-10%', '10%'])
  const rotateY = useTransform(scrollYProgress, [0, 1], [0, 15])

  const specs = [
    { icon: <Wifi className="h-5 w-5" />, label: "Wireless", value: "Bluetooth 5.3", code: "bt: 5.3" },
    { icon: <Battery className="h-5 w-5" />, label: "Battery", value: "48 hours", code: "bat: 48h" },
    { icon: <Cpu className="h-5 w-5" />, label: "Processor", value: "Neural M2 Chip", code: "proc: M2" },
    { icon: <Headphones className="h-5 w-5" />, label: "Comfort", value: "Ultra-light design", code: "wt: 12g" }
  ]

  const codeBlocks = [
    "const thoughts = await brain.read();",
    "const intent = ai.interpret(thoughts);",
    "device.execute(intent);"
  ]

  return (
    <section ref={ref} className="py-32 px-4 relative overflow-hidden">
      {/* Animated background elements */}
      <motion.div 
        style={{ x }}
        className="absolute top-0 left-0 w-full h-full opacity-5"
      >
        <div className="neural-grid w-full h-full" />
      </motion.div>

      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, type: "spring", stiffness: 50 }}
          >
            <motion.h2 
              className="text-5xl md:text-6xl font-bold mb-8"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Designed for the
              <span className="text-gradient-neural block mt-2 glow-text"> human mind</span>
            </motion.h2>
            
            <motion.p 
              className="text-xl text-apple-gray mb-12 leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Every detail has been <span className="font-mono-code text-neural-purple">meticulously.crafted()</span> to provide the most comfortable 
              and intuitive brain-computer interface experience ever created.
            </motion.p>
            
            {/* Code execution flow */}
            <motion.div 
              className="mb-12 code-snippet rounded-xl p-6"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <div className="flex items-center mb-4">
                <Code2 className="h-5 w-5 text-green-400 mr-2" />
                <span className="text-green-400 font-mono-code text-sm">Neural Processing Pipeline</span>
              </div>
              {codeBlocks.map((line, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.8 + index * 0.2 }}
                  className="font-mono-code text-white/90 text-sm mb-1 flex items-center"
                >
                  <span className="text-neural-cyan mr-2">{`0${index + 1}`}</span>
                  <span>{line}</span>
                </motion.div>
              ))}
            </motion.div>
            
            <div className="space-y-8 mb-12">
              {[
                {
                  title: "Non-invasive Technology",
                  description: "Advanced sensors read brain signals without any surgical procedures",
                  code: "sensors.read(eeg, safe=true)"
                },
                {
                  title: "AI-Powered Interpretation", 
                  description: "Large language models understand and translate your thoughts accurately",
                  code: "llm.interpret(signals, confidence=0.97)"
                },
                {
                  title: "Seamless Integration",
                  description: "Works with all your devices and applications out of the box",
                  code: "api.connect(all_devices)"
                }
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -50, scale: 0.9 }}
                  whileInView={{ opacity: 1, x: 0, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  className="flex items-start space-x-6 group"
                >
                  <motion.div 
                    className="w-16 h-16 bg-gradient-to-br from-neural-purple to-neural-blue rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:shadow-lg transition-shadow"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                  >
                    <span className="text-white font-mono-code font-bold text-lg">{index + 1}</span>
                  </motion.div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-xl mb-2 group-hover:text-neural-purple transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-apple-gray mb-2 leading-relaxed">
                      {item.description}
                    </p>
                    <code className="font-mono-code text-xs text-neural-purple/70 bg-purple-50 px-2 py-1 rounded">
                      {item.code}
                    </code>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-6">
              {specs.map((spec, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30, scale: 0.9 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ 
                    delay: index * 0.1,
                    type: "spring",
                    stiffness: 100
                  }}
                >
                  <Tilt
                    tiltMaxAngleX={5}
                    tiltMaxAngleY={5}
                    perspective={500}
                    transitionSpeed={1000}
                  >
                    <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all border border-purple-100 group">
                      <div className="flex items-center space-x-3 text-neural-purple mb-3">
                        <motion.div 
                          whileHover={{ rotate: 360 }}
                          transition={{ duration: 0.5 }}
                        >
                          {spec.icon}
                        </motion.div>
                        <span className="text-sm font-medium">{spec.label}</span>
                      </div>
                      <p className="text-sm font-semibold text-gray-900 mb-2">{spec.value}</p>
                      <code className="font-mono-code text-xs text-neural-purple/60 bg-purple-50 px-2 py-1 rounded block group-hover:text-neural-purple transition-colors">
                        {spec.code}
                      </code>
                    </div>
                  </Tilt>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 100, rotateY: -15 }}
            whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, type: "spring", stiffness: 50 }}
            style={{ rotateY }}
            className="relative"
          >
            <Tilt
              tiltMaxAngleX={15}
              tiltMaxAngleY={15}
              perspective={1000}
              transitionSpeed={2000}
            >
              <div className="aspect-square bg-gradient-to-br from-purple-100 to-blue-100 rounded-3xl overflow-hidden relative shadow-2xl">
                {/* Neural grid background */}
                <div className="absolute inset-0 neural-grid opacity-20" />
                
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-80 h-80 relative">
                    {/* Pulsing circles */}
                    {[0, 1, 2, 3].map((index) => (
                      <motion.div
                        key={index}
                        className="absolute inset-0 border-2 border-neural-purple/30 rounded-full"
                        style={{ 
                          inset: `${index * 20}px`,
                        }}
                        animate={{ 
                          scale: [1, 1.1, 1],
                          opacity: [0.3, 0.6, 0.3]
                        }}
                        transition={{ 
                          duration: 3,
                          repeat: Infinity,
                          delay: index * 0.5
                        }}
                      />
                    ))}
                    
                    <div className="absolute inset-0 flex items-center justify-center">
                      <motion.div 
                        className="text-center text-neural-purple"
                        animate={{ 
                          rotateY: [0, 360],
                        }}
                        transition={{
                          duration: 20,
                          repeat: Infinity,
                          ease: "linear"
                        }}
                      >
                        <motion.div
                          animate={{
                            y: [0, -10, 0],
                            scale: [1, 1.05, 1]
                          }}
                          transition={{
                            duration: 4,
                            repeat: Infinity,
                            ease: "easeInOut"
                          }}
                        >
                          <Headphones className="h-32 w-32 mx-auto mb-4 drop-shadow-lg" />
                        </motion.div>
                        <p className="font-mono-code font-semibold text-lg">NeuroLink.Device</p>
                        <div className="flex items-center justify-center space-x-2 mt-2">
                          <Braces className="h-4 w-4" />
                          <span className="text-sm font-mono-code opacity-70">v2.1.0</span>
                        </div>
                      </motion.div>
                    </div>
                  </div>
                </div>
              </div>
            </Tilt>
            
            {/* Floating status indicators */}
            {[
              { label: "EEG Active", status: "online", pos: "-top-6 -left-6", color: "green" },
              { label: "AI Processing", status: "active", pos: "-bottom-6 -right-6", color: "blue" },
              { label: "Signal Quality", status: "97.3%", pos: "top-6 -right-6", color: "purple" }
            ].map((indicator, index) => (
              <motion.div
                key={index}
                animate={{ 
                  y: [0, -8, 0],
                  rotateZ: [0, 2, -2, 0]
                }}
                transition={{ 
                  duration: 3 + index,
                  repeat: Infinity,
                  delay: index * 0.5
                }}
                className={`absolute ${indicator.pos} bg-white/95 backdrop-blur-sm rounded-2xl p-4 shadow-xl border border-gray-200`}
              >
                <div className="flex items-center space-x-3">
                  <div className={`w-3 h-3 bg-${indicator.color}-500 rounded-full animate-pulse`} />
                  <div>
                    <p className="text-sm font-semibold font-mono-code">{indicator.label}</p>
                    <p className="text-xs text-apple-gray font-mono-code">{indicator.status}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default ProductShowcase