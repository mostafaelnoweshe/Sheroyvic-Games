import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLoaderStore } from '../store/loaderStore';
import './Loader.css';

const Loader = () => {
  const showLoader = useLoaderStore((state) => state.showLoader);
  const finishLoading = useLoaderStore((state) => state.finishLoading);

  useEffect(() => {
    if (!showLoader) return undefined;

    const timer = window.setTimeout(finishLoading, 3000);
    return () => window.clearTimeout(timer);
  }, [showLoader, finishLoading]);

  return (
    <>
      <audio
        id="loading-audio"
        src="/Sound/virtual_vibes-glitch-sound-effect-hd-379466.mp3"
        preload="auto"
      />
      <AnimatePresence>
        {showLoader && (
          <motion.div
            className="loader-container"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: 'easeInOut' }}
          >
            <motion.h1
              className="loader-text"
              animate={{ opacity: [1, 0, 1] }}
              transition={{ duration: 0.8, repeat: Infinity, ease: 'steps(2)' }}
            >
              LOADING...
            </motion.h1>

            <div className="loading-bar-container">
              <motion.div
                className="loading-bar"
                initial={{ width: '0%' }}
                animate={{ width: '100%' }}
                transition={{ duration: 2, ease: 'linear' }}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Loader;