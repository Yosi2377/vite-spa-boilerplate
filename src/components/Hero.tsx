import { motion, useScroll, useTransform } from 'framer-motion'
import { ChevronRight, Terminal, Code, Cpu } from 'lucide-react'
import { useRef, useEffect, useState } from 'react'

const Hero = () => {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  })
  
  const [typedText, setTypedText] = useState('')
  const fullText = 'brain.connect(thoughts => ai.interpret(thoughts))'
  
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '50%'])
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0.3])

  useEffect(() => {
    let i = 0
    const timer = setInterval(() => {
      if (i < fullText.length) {
        setTypedText(fullText.slice(0, i + 1))
        i++
      } else {
        clearInterval(timer)
        setTimeout(() => {
          setTypedText('')
          i = 0
        }, 2000)
      }
    }, 100)

    return () => clearInterval(timer)
  }, [])

  return (
    <section 
      ref={ref}
      className="relative min-h-screen flex items-center justify-center overflow-hidden neural-grid"
    >
      <motion.div 
        style={{ y, opacity }}
        className="absolute inset-0 bg-gradient-to-br from-purple-50 via-white to-blue-50" 
      />
      
      <div className="absolute inset-0 overflow-hidden">
        <motion.div 
          animate={{ 
            x: [0, 100, 0],
            y: [0, -50, 0],
            scale: [1, 1.1, 1]
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-40 -right-40 w-80 h-80 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30" 
        />
        <motion.div 
          animate={{ 
            x: [0, -80, 0],
            y: [0, 30, 0],
            scale: [1, 0.9, 1]
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30" 
        />
        <motion.div 
          animate={{ 
            rotate: [0, 360],
            scale: [1, 1.2, 1]
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-pink-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20" 
        />
      </div>

      <div className="relative z-10 text-center px-4 max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-8"
        >
          <motion.div 
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-mono-code text-sm text-neural-purple mb-4 bg-black/10 backdrop-blur-sm rounded-lg p-4 inline-block"
          >
            <span className="text-green-500">$</span> {typedText}
            <span className="animate-pulse">|</span>
          </motion.div>

          <h1 className="text-6xl md:text-7xl lg:text-9xl font-bold mb-6 animate-fade-scale">
            <motion.span
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="inline-block"
            >
              Think.
            </motion.span>
            <br />
            <motion.span
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="text-gradient-neural inline-block glow-text"
            >
              Connect.
            </motion.span>
            <br />
            <motion.span
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="inline-block animate-float"
            >
              Transform.
            </motion.span>
          </h1>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            className="text-xl md:text-2xl text-apple-gray mb-8 max-w-4xl mx-auto leading-relaxed"
          >
            Introducing <span className="font-mono-code text-neural-purple font-semibold">NeuroLink</span> — the revolutionary brain-computer interface 
            that translates your <span className="text-gradient font-semibold">thoughts into action</span> using advanced AI.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.1 }}
            className="flex flex-col sm:flex-row gap-4 justify-center mb-16"
          >
            <motion.button
              whileHover={{ 
                scale: 1.05,
                boxShadow: "0 20px 40px rgba(124, 58, 237, 0.3)"
              }}
              whileTap={{ scale: 0.95 }}
              className="bg-neural-purple text-white px-8 py-4 rounded-full text-lg font-medium hover:bg-purple-700 transition-all inline-flex items-center justify-center group animate-pulse-glow"
            >
              <Terminal className="mr-2 h-5 w-5" />
              Initialize Demo
              <ChevronRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="border-2 border-neural-purple text-neural-purple px-8 py-4 rounded-full text-lg font-medium hover:bg-neural-purple hover:text-white transition-all inline-flex items-center justify-center font-mono-code"
            >
              <Code className="mr-2 h-5 w-5" />
              View Documentation
            </motion.button>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 80, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1, delay: 1.3 }}
          className="relative mx-auto max-w-5xl perspective-card"
        >
          <div className="aspect-video bg-gradient-to-br from-neutral-900 via-purple-900 to-blue-900 rounded-2xl shadow-2xl overflow-hidden card-3d border border-neural-purple/30">
            <div className="w-full h-full flex items-center justify-center p-8">
              <div className="text-white text-center">
                <motion.div
                  animate={{ 
                    scale: [1, 1.1, 1],
                    rotate: [0, 5, -5, 0]
                  }}
                  transition={{ duration: 4, repeat: Infinity }}
                  className="w-32 h-32 mx-auto mb-6 relative"
                >
                  <div className="absolute inset-0 border-4 border-white rounded-full animate-spin" style={{ animationDuration: '3s' }} />
                  <div className="absolute inset-2 border-2 border-neural-cyan rounded-full animate-spin" style={{ animationDuration: '2s', animationDirection: 'reverse' }} />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Cpu className="h-12 w-12 text-neural-purple animate-pulse" />
                  </div>
                </motion.div>
                
                <div className="font-mono-code space-y-2">
                  <motion.p 
                    animate={{ opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="text-2xl font-semibold text-green-400"
                  >
                    &gt; Neural Interface Online
                  </motion.p>
                  <motion.p 
                    animate={{ opacity: [0.3, 0.8, 0.3] }}
                    transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
                    className="text-white/80"
                  >
                    Processing brain signals... 1.2ms latency
                  </motion.p>
                  <motion.div 
                    className="text-xs text-neural-cyan mt-4 space-y-1"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 2 }}
                  >
                    <div>Thought pattern: Creative mode detected</div>
                    <div>AI confidence: 97.3%</div>
                    <div>Status: Ready for command execution</div>
                  </motion.div>
                </div>
              </div>
            </div>
          </div>

          {/* Floating tech indicators */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 3, repeat: Infinity, delay: 1 }}
            className="absolute -top-6 -left-6 bg-white/90 backdrop-blur-sm rounded-lg p-3 shadow-lg"
          >
            <div className="flex items-center space-x-2 text-xs font-mono-code">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              <span>EEG Active</span>
            </div>
          </motion.div>

          <motion.div
            animate={{ y: [0, -15, 0] }}
            transition={{ duration: 4, repeat: Infinity, delay: 2 }}
            className="absolute -bottom-6 -right-6 bg-white/90 backdrop-blur-sm rounded-lg p-3 shadow-lg"
          >
            <div className="flex items-center space-x-2 text-xs font-mono-code">
              <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
              <span>AI Processing</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default Hero