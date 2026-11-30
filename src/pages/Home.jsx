import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { useLoaderStore } from '../store/loaderStore'
import gamepadImage from '../assets/1618c217a72e62b638c998b57ec2151a-removebg-preview.png'
import './Home.css'

const Home = () => {
  const navigate = useNavigate()
  const startLoading = useLoaderStore((state) => state.startLoading)

  const handlePlayNow = () => {
    startLoading()
    window.setTimeout(() => navigate('/main'), 3000)
  };

  return (
    <section>
        <div className="home-container ">
            
            <div className="home-title-wrap">
              <img className="home-title-gamepad" src={gamepadImage} alt="" aria-hidden="true" />
              <motion.h1
                className="home-title text-white font-bold drop-shadow-mauve-950 text-center w-full wrap-break-word px-4"
                initial={{ opacity: 0, y: -30, scale: 0.95 }}
                animate={{
                  opacity: 1,
                  y: 0,
                  scale: 1,
                  x: [0, -2, 2, -2, 2, 0],
                  skewX: [0, -10, 10, -5, 5, 0],
                  textShadow: [
                    '0px 0px 0px rgba(0,0,0,0)',
                    '2px 2px 0px #ff00ff, -2px -2px 0px #00ffff',
                    '-2px 1px 0px #ff00ff, 2px -1px 0px #00ffff',
                    '0px 0px 0px rgba(0,0,0,0)',
                  ],
                }}
                transition={{
                  opacity: { duration: 0.8 },
                  y: { duration: 0.8 },
                  scale: { duration: 0.8 },
                  x: { duration: 0.2, repeat: Infinity, repeatDelay: 3, ease: 'linear' },
                  skewX: { duration: 0.2, repeat: Infinity, repeatDelay: 3, ease: 'linear' },
                  textShadow: { duration: 0.2, repeat: Infinity, repeatDelay: 3, ease: 'linear' },
                }}
                whileHover={{ scale: 1.04, textShadow: '0px 0px 20px rgba(255,255,255,0.6)' }}
              >
                Sheryovic
              </motion.h1>
            </div>

            <span className="play-now-wrap">
              <button className="gamic-btn center " onClick={handlePlayNow}>
                Play Now
              </button>
            </span>

            <div className="icons">
                <motion.a
                  href="https://www.facebook.com/MG.SHEYO"
                  className="icon-link"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                  whileHover={{ scale: 1.2, color: '#00ff41' }}
                  aria-label="Facebook"
                >
                  <i className="fab fa-facebook-f" aria-hidden="true"></i>
                </motion.a>
                <motion.a
                  href="https://x.com/mostafagenede"
                  className="icon-link"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.5 }}
                  whileHover={{ scale: 1.2, color: '#00ff41' }}
                  aria-label="X"
                >
                  <i className="fab fa-twitter" aria-hidden="true"></i>
                </motion.a>
                <motion.a
                  href="https://www.instagram.com/soy_sheryo/"
                  className="icon-link"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.7 }}
                  whileHover={{ scale: 1.2, color: '#00ff41' }}
                  aria-label="Instagram"
                >
                  <i className="fab fa-instagram" aria-hidden="true"></i>
                </motion.a>
                <motion.a
                  href="https://www.linkedin.com/in/mostafa-el-nowishi-17a1962a4/"
                  className="icon-link"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.7 }}
                  whileHover={{ scale: 1.2, color: '#00ff41' }}
                  aria-label="LinkedIn"
                >
                  <i className="fab fa-linkedin-in" aria-hidden="true"></i>
                </motion.a>
                <motion.a
                  href="https://github.com/mostafaelnoweshe"
                  className="icon-link"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.7 }}
                  whileHover={{ scale: 1.2, color: '#00ff41' }}
                  aria-label="GitHub"
                >
                  <i className="fab fa-github" aria-hidden="true"></i>
                </motion.a>
            </div>

        {/* <div className="text-white text-center">
                  Sheryovic-V for Games - All Rights Reserved
                </div> */}
        </div>

    </section>

  )
}

export default Home