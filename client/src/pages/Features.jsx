import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

// Counter component for animated numbers
const Counter = ({ value, duration = 2 }) => {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const counterRef = useRef(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          setIsVisible(true);
          hasAnimated.current = true;
        }
      },
      { threshold: 0.5 }
    );

    if (counterRef.current) {
      observer.observe(counterRef.current);
    }

    return () => {
      if (counterRef.current) {
        observer.unobserve(counterRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (isVisible) {
      let start = 0;
      const end = value;
      const incrementTime = (duration * 1000) / end;
      
      const timer = setInterval(() => {
        start += 1;
        setCount(start);
        if (start >= end) clearInterval(timer);
      }, incrementTime);
      
      return () => clearInterval(timer);
    }
  }, [isVisible, value, duration]);

  return <span ref={counterRef}>{count}</span>;
};

const Features = () => {
  const [stats] = useState([
    { number: 10, label: 'Million+ Images Generated', suffix: 'M+' },
    { number: 100, label: 'Art Styles', suffix: '+' },
    { number: 99.9, label: 'Uptime', suffix: '%' },
    { number: 50, label: 'Thousand+ Active Users', suffix: 'K+' }
  ]);

  const features = [
    {
      icon: '🎨',
      title: 'AI-Powered Art Generation',
      description: 'Transform your ideas into stunning visual art with our advanced AI algorithms that understand context and style preferences.',
      highlights: ['100+ art styles', 'Context-aware generation', 'Style blending capabilities']
    },
    {
      icon: '⚡',
      title: 'Lightning Fast Generation',
      description: 'Create high-quality images in seconds, not hours. Our optimized AI models deliver results faster than traditional methods.',
      highlights: ['< 30 second generation', 'Batch processing', 'Real-time preview']
    },
    {
      icon: '🖼️',
      title: 'Smart Image Enhancement',
      description: 'Automatically enhance and upscale your generated images without losing quality or artistic integrity.',
      highlights: ['4x resolution upscaling', 'Noise reduction', 'Artifact removal']
    },
    {
      icon: '🔒',
      title: 'Private & Secure',
      description: 'Your creations remain yours alone. We never use your generated images for training our models without explicit permission.',
      highlights: ['End-to-end encryption', 'Private gallery', 'No data sharing']
    },
    {
      icon: '🌍',
      title: 'Multi-Style Support',
      description: 'From photorealistic to abstract, anime to oil painting - generate images in any style you can imagine.',
      highlights: ['50+ artistic styles', 'Custom style training', 'Style transfer']
    },
    {
      icon: '🚀',
      title: 'API Access',
      description: 'Integrate our AI image generation capabilities directly into your applications with our developer-friendly API.',
      highlights: ['RESTful API', 'Webhook support', 'Developer dashboard']
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4">
            Powerful Features
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover the cutting-edge capabilities that make our AI image generation platform stand out from the rest
          </p>
        </motion.div>

        {/* Stats Section */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="text-center p-6 bg-white rounded-xl shadow-lg border border-gray-100"
            >
              <div className="text-3xl font-bold text-blue-600 mb-2">
                <Counter value={stat.number} duration={2} />
                {stat.suffix}
              </div>
              <div className="text-gray-600">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Features Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="bg-white rounded-xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
            >
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">{feature.title}</h3>
              <p className="text-gray-600 mb-4">{feature.description}</p>
              <ul className="space-y-2">
                {feature.highlights.map((highlight, i) => (
                  <li key={i} className="flex items-center text-sm text-gray-500">
                    <span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
                    {highlight}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>

        {/* Unique Selling Points */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white mb-16"
        >
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-6">What Makes Us Unique</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="flex items-start">
                  <div className="text-2xl mr-4">✨</div>
                  <div>
                    <h4 className="font-semibold mb-2">Proprietary AI Models</h4>
                    <p className="text-blue-100">Our custom-trained models understand artistic concepts better than generic AI solutions</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="text-2xl mr-4">🤖</div>
                  <div>
                    <h4 className="font-semibold mb-2">Smart Prompt Assistance</h4>
                    <p className="text-blue-100">AI-powered suggestions help you create better prompts for optimal results</p>
                  </div>
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex items-start">
                  <div className="text-2xl mr-4">🎯</div>
                  <div>
                    <h4 className="font-semibold mb-2">Precision Control</h4>
                    <p className="text-blue-100">Fine-tune every aspect of your generated images with advanced control parameters</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="text-2xl mr-4">🔄</div>
                  <div>
                    <h4 className="font-semibold mb-2">Iterative Refinement</h4>
                    <p className="text-blue-100">Easily refine and regenerate images based on previous results</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <h2 className="text-3xl font-bold text-gray-800 mb-6">Ready to Create Magic?</h2>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            Join thousands of creators who are already transforming their ideas into stunning visual art with our AI platform.
          </p>
          <div className="space-y-4 sm:space-y-0 sm:space-x-4 sm:flex sm:justify-center">
            <Link
              to="/result"
              className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors duration-300"
            >
              Start Creating Now
            </Link>
            <Link
              to="/buy"
              className="inline-block border border-blue-600 text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-600 hover:text-white transition-colors duration-300"
            >
              Get Premium Credits
            </Link>
          </div>
        </motion.div>

        {/* Technology Stack */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-16 text-center"
        >
          <h3 className="text-2xl font-semibold text-gray-800 mb-6">Powered by Cutting-Edge Technology</h3>
          <div className="flex flex-wrap justify-center gap-6">
            {['Deep Learning', 'Neural Networks', 'GAN Technology', 'Cloud GPU', 'AI Optimization', 'Secure Infrastructure'].map((tech, index) => (
              <span key={index} className="bg-gray-100 text-gray-700 px-4 py-2 rounded-full text-sm font-medium">
                {tech}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Features;