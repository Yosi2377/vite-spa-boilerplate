import { motion } from 'framer-motion'
import { Check, Star, ArrowRight } from 'lucide-react'

const Product = () => {
  const models = [
    {
      name: "NeuroLink Essential",
      price: "$999",
      description: "Perfect for beginners exploring brain-computer interfaces",
      features: [
        "8-channel neural sensing",
        "Basic thought-to-text",
        "10-hour battery life",
        "Standard comfort fit",
        "Mobile app control"
      ],
      highlighted: false
    },
    {
      name: "NeuroLink Pro",
      price: "$2,499",
      description: "Professional-grade interface for power users",
      features: [
        "32-channel neural sensing",
        "Advanced thought-to-action",
        "48-hour battery life",
        "Adaptive comfort system",
        "Full API access",
        "Real-time brain mapping",
        "Custom AI training"
      ],
      highlighted: true
    },
    {
      name: "NeuroLink Research",
      price: "Contact us",
      description: "Enterprise solution for research institutions",
      features: [
        "128-channel neural sensing",
        "Research-grade accuracy",
        "Unlimited battery with dock",
        "Multi-user support",
        "Advanced analytics suite",
        "Custom integrations",
        "Priority support"
      ],
      highlighted: false
    }
  ]

  return (
    <div className="pt-32 pb-24 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Choose your <span className="text-gradient">NeuroLink</span>
          </h1>
          <p className="text-xl text-apple-gray max-w-3xl mx-auto">
            From personal use to professional research, find the perfect 
            brain-computer interface for your needs.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 mb-24">
          {models.map((model, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`relative rounded-2xl p-8 ${
                model.highlighted 
                  ? 'bg-gradient-to-br from-neural-purple to-neural-blue text-white shadow-2xl scale-105' 
                  : 'bg-white shadow-lg'
              }`}
            >
              {model.highlighted && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-yellow-400 text-black px-4 py-1 rounded-full text-sm font-semibold">
                    Most Popular
                  </span>
                </div>
              )}
              
              <h3 className="text-2xl font-bold mb-2">{model.name}</h3>
              <p className={`text-sm mb-4 ${model.highlighted ? 'text-white/90' : 'text-apple-gray'}`}>
                {model.description}
              </p>
              <div className="text-3xl font-bold mb-6">{model.price}</div>
              
              <ul className="space-y-3 mb-8">
                {model.features.map((feature, i) => (
                  <li key={i} className="flex items-start space-x-2">
                    <Check className={`h-5 w-5 flex-shrink-0 ${
                      model.highlighted ? 'text-white' : 'text-neural-purple'
                    }`} />
                    <span className={`text-sm ${model.highlighted ? 'text-white/90' : ''}`}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>
              
              <button className={`w-full py-3 rounded-full font-medium transition-all ${
                model.highlighted 
                  ? 'bg-white text-neural-purple hover:bg-gray-100' 
                  : 'bg-neural-purple text-white hover:bg-purple-700'
              }`}>
                {model.price === "Contact us" ? "Contact Sales" : "Pre-order Now"}
              </button>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-3xl p-12 text-center"
        >
          <div className="flex justify-center mb-4">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="h-6 w-6 text-yellow-400 fill-current" />
            ))}
          </div>
          <h2 className="text-3xl font-bold mb-4">Trusted by thousands of pioneers</h2>
          <p className="text-lg text-apple-gray mb-8 max-w-2xl mx-auto">
            "NeuroLink has completely transformed how I interact with technology. 
            It's like having a direct line from my thoughts to my devices."
          </p>
          <div className="flex items-center justify-center space-x-2 text-neural-purple">
            <span className="font-medium">Read more reviews</span>
            <ArrowRight className="h-5 w-5" />
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default Product