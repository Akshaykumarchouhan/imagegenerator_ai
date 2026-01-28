import React from 'react'
import { stepsData } from '../assets/assets'
import { motion } from 'framer-motion'

const Steps = () => {
  return (
    <motion.div
      initial={{ opacity: 0.2, y: 100 }}
      transition={{ duration: 1 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className='flex flex-col items-center justify-center my-32'
    >
      <motion.h1
        className='text-3xl sm:text-4xl font-semibold mb-2 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text'
        style={{
          WebkitTextFillColor: 'transparent',
          backgroundSize: '200% 100%',
          animation: 'gradient 3s linear infinite'
        }}
      >
        How it Works
      </motion.h1>

      <motion.p
        className='text-lg text-gray-600 mb-8 bg-gradient-to-r from-teal-500 via-blue-500 to-purple-500 bg-clip-text'
        style={{
          WebkitTextFillColor: 'transparent',
          backgroundSize: '200% 100%',
          animation: 'gradient 3s linear infinite'
        }}
      >
        Transform words Into Stunning Images
      </motion.p>

      <div className='space-y-4 w-full max-w-3xl text-sm'>
        {stepsData.map((item, index) => (
          <motion.div
            key={index}
            className='flex items-center gap-4 p-5 px-8 bg-white/5 shadow-lg border border-white/10 rounded-lg overflow-hidden relative group backdrop-blur-sm'
            whileHover={{
              scale: 1.02,
              borderColor: 'rgba(6,182,212,0.5)',
            }}
            transition={{ duration: 0.3 }}
          >
            {/* Proximity Glow Effect */}
            <div className='absolute inset-0 bg-gradient-to-r from-cyan-500/10 via-purple-500/10 to-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl' />

            <div className='relative z-10 bg-slate-800/80 p-3 rounded-full border border-white/10 shadow-inner group-hover:bg-slate-700 transition-colors duration-300'>
              <img src={item.icon} alt="" className="w-6 h-6 invert opacity-80" />
            </div>

            <div className='relative z-10'>
              <motion.h2
                className='text-xl font-medium text-white group-hover:text-cyan-300 transition-colors duration-300'
              >
                {item.title}
              </motion.h2>
              <p className='text-gray-400 group-hover:text-gray-300 transition-colors duration-300'>
                {item.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>

    </motion.div>
  )
}

export default Steps
