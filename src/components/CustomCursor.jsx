import React, { useEffect, useState } from 'react';
// eslint-disable-next-line no-unused-vars
import { motion, useSpring, useMotionValue } from 'framer-motion';

const CustomCursor = () => {
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // سرعات مختلفة للسهم الرئيسي والخيالات اللي وراه
  const snappy = { damping: 40, stiffness: 800, mass: 0.1 }; // السهم الأخضر (سريع جداً وبيلمس الماوس بالظبط)
  const medium = { damping: 30, stiffness: 300, mass: 0.3 }; // الخيال اللبني
  const slow = { damping: 20, stiffness: 150, mass: 0.5 };   // الخيال الوردي

  const xMain = useSpring(mouseX, snappy);
  const yMain = useSpring(mouseY, snappy);
  
  const xCyan = useSpring(mouseX, medium);
  const yCyan = useSpring(mouseY, medium);
  
  const xPink = useSpring(mouseX, slow);
  const yPink = useSpring(mouseY, slow);

  const [isHovering, setIsHovering] = useState(false);
  const [isClicked, setIsClicked] = useState(false);

  useEffect(() => {
    const clickSound = new Audio('/Sound/soundreality-sound-of-mouse-click-3-478757.mp3');
    clickSound.preload = 'auto';

    const moveMouse = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    const playClickSound = () => {
      clickSound.currentTime = 0;
      clickSound.play().catch((err) => console.error('Click sound play failed:', err));
    };

    const handlePointerDown = (event) => {
      if (event.button === 0) playClickSound();
    };

    const handleClick = (event) => {
      if (event.detail === 0) playClickSound();
    };

    const handleMouseDown = () => setIsClicked(true);
    const handleMouseUp = () => setIsClicked(false);
    const handleHoverStart = () => setIsHovering(true);
    const handleHoverEnd = () => setIsHovering(false);

    window.addEventListener("mousemove", moveMouse);
    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);
    document.addEventListener("pointerdown", handlePointerDown, true);
    document.addEventListener("click", handleClick, true);
    
    // مراقبة الهوفر على الزراير واللينكات والأيقونات
    document.querySelectorAll("button, a, .icon-link").forEach(el => {
      el.addEventListener("mouseenter", handleHoverStart);
      el.addEventListener("mouseleave", handleHoverEnd);
    });

    return () => {
      window.removeEventListener("mousemove", moveMouse);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      document.removeEventListener("pointerdown", handlePointerDown, true);
      document.removeEventListener("click", handleClick, true);
    };
  }, [mouseX, mouseY]);

  // رسمة السهم الحادة (Custom SVG Path)
  const arrowPath = "M1 1 L11 25 L14 14 L25 11 Z"; 

  return (
    <div className="fixed top-0 left-0 pointer-events-none z-999999">
      
      {/* 1. الخيال الوردي (بيأتي في المؤخرة) */}
      <motion.svg
        className="absolute w-8 h-8 mix-blend-screen"
        style={{ x: xPink, y: yPink }}
        viewBox="0 0 28 28"
      >
        <path d={arrowPath} fill="#ff00ff" stroke="#ff00ff" strokeWidth="1" strokeLinejoin="round"/>
      </motion.svg>

      {/* 2. الخيال اللبني (في المنتصف) */}
      <motion.svg
        className="absolute w-8 h-8 mix-blend-screen"
        style={{ x: xCyan, y: yCyan }}
        viewBox="0 0 28 28"
      >
        <path d={arrowPath} fill="#00ffff" stroke="#00ffff" strokeWidth="1" strokeLinejoin="round"/>
      </motion.svg>

      {/* 3. السهم الرئيسي الأخضر الفسفوري (يتبع الماوس بدقة) */}
      <motion.svg
        className="absolute w-8 h-8 drop-shadow-[0_0_10px_#00ff41]"
        style={{ x: xMain, y: yMain }}
        viewBox="0 0 28 28"
        animate={{ 
          scale: isClicked ? 0.8 : isHovering ? 1.2 : 1, // يصغر مع الكليك، ويكبر لما تقف على زرار
          rotate: isHovering ? -15 : 0 // يميل شوية كأنه بيستعد للضغط
        }}
        transition={{ type: "spring", stiffness: 400, damping: 20 }}
      >
        <path 
          d={arrowPath} 
          // لونه بيقلب أبيض ساطع لو وقفت على زرار، وبيرجع أخضر في العادي
          fill={isHovering ? "#ffffff" : "#00ff41"} 
          stroke={isHovering ? "#00ff41" : "#ffffff"} 
          strokeWidth="1.5" 
          strokeLinejoin="round"
        />
      </motion.svg>

      {/* تأثير نبضة (Pulse) خفيفة عند الكليك من سن السهم */}
      {isClicked && (
        <motion.div
          className="absolute w-6 h-6 border-2 border-[#00ff41] rounded-full"
          style={{ x: xMain, y: yMain, marginLeft: '-4px', marginTop: '-4px' }}
          initial={{ scale: 0, opacity: 1 }}
          animate={{ scale: 3, opacity: 0 }}
          transition={{ duration: 0.4 }}
        />
      )}

    </div>
  );
};

export default CustomCursor;