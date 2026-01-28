import React, { useContext } from 'react'
import { assets } from '../assets/assets'
import { motion } from "motion/react"
import { AppContext } from '../context/AppContext'
import { useNavigate } from 'react-router-dom'
const Header = () => {

  const { user, setShowLogin } = useContext(AppContext)
  const navigate = useNavigate()

  const onClickHandler = () => {
    if (user) {
      navigate('/result')
    } else {
      setShowLogin(true)
    }
  }

  return (
    <motion.div className='flex flex-col justify-center items-center text-center my-20'
      initial={{ opacity: 0.2, y: 100 }}
      transition={{ duration: 1 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}>

      <motion.div
        className='text-stone-500 inline-flex text-center gap-2 bg-white px-6 py-1 rounded-full border border-neutral-500'
        style={{ backgroundColor: 'rgba(255, 255, 255, 0.1)', borderColor: 'rgba(255, 255, 255, 0.2)' }}
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.8 }}
      >
        <p className="text-gray-200">Best Text to image generator</p>
        <img src={assets.star_icon} alt="" />
      </motion.div>

      <motion.div
        className="perspective-1000"
        initial={{ rotateX: 90 }}
        animate={{ rotateX: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
      >
        <motion.h1
          className='text-4xl max-w-[300px] sm:text-7xl sm:max-w-[700px] mx-auto mt-10 text-center font-bold tracking-tight'
          whileHover={{ scale: 1.02 }}
        >
          Turn text to <span className='text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500'>image</span>, in seconds
        </motion.h1>
      </motion.div>

      <motion.p className='text-center max-w-xl mx-auto mt-5 text-gray-300' initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6, duration: 0.8 }}>Unleash your creativity with AI. Turn your imagination into visual art in seconds - just type, and watch the magic happen</motion.p>

      <motion.button
        onClick={onClickHandler}
        className='sm:text-lg text-white bg-gradient-to-r from-cyan-500 to-purple-600 w-auto mt-8 px-12 py-3 flex items-center gap-2 rounded-full cursor-pointer shadow-[0_0_20px_rgba(6,182,212,0.3)] hover:shadow-[0_0_30px_rgba(168,85,247,0.5)] transition-all'
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ default: { duration: 0.5 }, opacity: { delay: 0.8, duration: 1 } }}
      >
        Generate Images
        <img className='h-6' src={assets.star_group} alt="" />
      </motion.button>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className='flex flex-wrap justify-center mt-16 gap-3'>
        {Array(6).fill('').map((items, index) => (
          <motion.img
            whileHover={{ scale: 1.1, rotate: Math.random() * 10 - 5, zIndex: 10 }}
            className='rounded hover:shadow-2xl hover:shadow-cyan-500/20 transition-all duration-300 cursor-pointer max-sm:w-10 border border-white/10'
            src={index % 2 == 0 ? assets.sample_img_2 : assets.sample_img_1} alt="" key={index} width={70} />
        ))}
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className='mt-2 text-gray-400'>Generated images from imagify</motion.p>

    </motion.div>
  )
}


export default Header
