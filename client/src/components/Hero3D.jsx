import React from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment, ContactShadows, Float, Sphere, Torus, Cone } from '@react-three/drei';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const AnimatedShapes = () => {
  return (
    <>
      <Float speed={2} rotationIntensity={1.5} floatIntensity={2}>
        <Sphere args={[1, 32, 32]} position={[-2.5, 1, -1]}>
          <meshStandardMaterial color="#f59e0b" roughness={0.1} metalness={0.8} />
        </Sphere>
      </Float>
      
      <Float speed={1.5} rotationIntensity={2} floatIntensity={1.5}>
        <Torus args={[0.8, 0.3, 16, 32]} position={[2.5, -0.5, 0]} rotation={[Math.PI / 4, Math.PI / 4, 0]}>
          <meshStandardMaterial color="#6366f1" roughness={0.2} metalness={0.5} />
        </Torus>
      </Float>

      <Float speed={3} rotationIntensity={1} floatIntensity={1}>
        <Cone args={[0.8, 1.5, 32]} position={[0, 1.5, 1]} rotation={[Math.PI / 2, 0, 0]}>
          <meshStandardMaterial color="#10b981" roughness={0.3} metalness={0.6} />
        </Cone>
      </Float>

      <Float speed={2} rotationIntensity={3} floatIntensity={2}>
        <Sphere args={[0.5, 32, 32]} position={[1.5, 2.5, -2]}>
          <meshStandardMaterial color="#ec4899" roughness={0.1} metalness={0.8} />
        </Sphere>
      </Float>
    </>
  );
};

const Hero3D = () => {
  return (
    <div className="relative w-full h-[80vh] min-h-[600px] rounded-[40px] overflow-hidden mb-16 group bg-gradient-to-br from-indigo-50/50 to-white border border-indigo-100 shadow-2xl">
      
      {/* 3D Canvas Background */}
      <div className="absolute inset-0 z-0">
        <Canvas camera={{ position: [0, 0, 8], fov: 45 }}>
          <ambientLight intensity={0.5} />
          <directionalLight position={[10, 10, 5]} intensity={1.5} />
          <Environment preset="city" />
          
          <AnimatedShapes />
          
          <ContactShadows position={[0, -2.5, 0]} opacity={0.5} scale={15} blur={2.5} far={4} />
          <OrbitControls 
            enableZoom={false} 
            enablePan={false} 
            autoRotate 
            autoRotateSpeed={0.8} 
            maxPolarAngle={Math.PI / 2} 
            minPolarAngle={Math.PI / 2} 
          />
        </Canvas>
      </div>

      {/* Foreground Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4 md:px-20 pointer-events-none">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-white/60 backdrop-blur-md rounded-full text-indigo-900 text-sm font-bold mb-8 border border-white/60 shadow-sm pointer-events-auto"
        >
          <span className="w-2.5 h-2.5 bg-accent rounded-full animate-ping"></span>
          Next-Gen Grocery Experience
        </motion.div>
        
        <motion.h1 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="text-5xl md:text-7xl lg:text-8xl font-black text-gray-900 leading-[1.05] mb-8 tracking-tight max-w-5xl"
        >
          Freshness You Can <span className="text-primary bg-clip-text text-transparent bg-gradient-to-r from-primary to-purple-600">Trust</span>,<br />
          Savings You'll <span className="text-secondary">Love!</span>
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          className="text-gray-600 text-lg md:text-xl max-w-2xl mb-12 font-medium"
        >
          Experience a new dimension of grocery shopping. Premium quality ingredients delivered with state-of-the-art precision directly to your doorstep.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.6, type: "spring" }}
          className="flex flex-wrap items-center justify-center gap-4 pointer-events-auto"
        >
          <Link to="/products" className="btn-primary !px-10 !py-4 !text-lg hover:!scale-105 shadow-primary/30">
            Shop Now
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14m-7-7 7 7-7 7"/>
            </svg>
          </Link>
          <Link to="/products" className="px-10 py-4 rounded-2xl bg-white/80 backdrop-blur-md border border-gray-200 text-gray-900 font-bold hover:bg-white hover:shadow-xl transition-all hover:-translate-y-1">
            View Deals
          </Link>
        </motion.div>
      </div>
    </div>
  );
};

export default Hero3D;
