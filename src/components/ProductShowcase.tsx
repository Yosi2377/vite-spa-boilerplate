import { motion } from 'framer-motion'
import { Headphones, Wifi, Battery, Cpu } from 'lucide-react'

const ProductShowcase = () => {
  const specs = [
    { icon: <Wifi className="h-5 w-5" />, label: "Wireless", value: "Bluetooth 5.3" },
    { icon: <Battery className="h-5 w-5" />, label: "Battery", value: "48 hours" },
    { icon: <Cpu className="h-5 w-5" />, label: "Processor", value: "Neural M2 Chip" },
    { icon: <Headphones className="h-5 w-5" />, label: "Comfort", value: "Ultra-light design" }
  ]

  return (
    <section className="py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-5xl font-bold mb-6">
              Designed for the
              <span className="text-gradient"> human mind</span>
            </h2>
            <p className="text-xl text-apple-gray mb-8">
              Every detail has been meticulously crafted to provide the most comfortable 
              and intuitive brain-computer interface experience ever created.
            </p>
            
            <div className="space-y-6 mb-8">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-neural-purple font-bold">1</span>
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-1">Non-invasive Technology</h3>
                  <p className="text-apple-gray">
                    Advanced sensors read brain signals without any surgical procedures
                  </p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-neural-purple font-bold">2</span>
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-1">AI-Powered Interpretation</h3>
                  <p className="text-apple-gray">
                    Large language models understand and translate your thoughts accurately
                  </p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-neural-purple font-bold">3</span>
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-1">Seamless Integration</h3>
                  <p className="text-apple-gray">
                    Works with all your devices and applications out of the box
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {specs.map((spec, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-gray-50 rounded-xl p-4"
                >
                  <div className="flex items-center space-x-2 text-neural-purple mb-1">
                    {spec.icon}
                    <span className="text-sm font-medium">{spec.label}</span>
                  </div>
                  <p className="text-sm font-semibold">{spec.value}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-square bg-gradient-to-br from-purple-100 to-blue-100 rounded-3xl overflow-hidden relative">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-64 h-64 relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-neural-purple to-neural-blue rounded-full opacity-20 animate-pulse" />
                  <div className="absolute inset-4 bg-gradient-to-br from-neural-purple to-neural-blue rounded-full opacity-30 animate-pulse animation-delay-1000" />
                  <div className="absolute inset-8 bg-gradient-to-br from-neural-purple to-neural-blue rounded-full opacity-40 animate-pulse animation-delay-2000" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center text-white">
                      <Headphones className="h-24 w-24 mx-auto mb-4" />
                      <p className="font-semibold">NeuroLink Device</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <motion.div
              animate={{ 
                y: [0, -10, 0],
              }}
              transition={{ 
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="absolute -bottom-6 -right-6 bg-white rounded-2xl shadow-xl p-4 z-10"
            >
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                <div>
                  <p className="text-sm font-semibold">Neural Activity</p>
                  <p className="text-xs text-apple-gray">Processing thoughts...</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default ProductShowcase