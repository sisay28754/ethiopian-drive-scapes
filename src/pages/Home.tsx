import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera } from '@react-three/drei';
import { Suspense } from 'react';

// A simple placeholder for a 3D car model
const CarModel = () => {
  return (
    <mesh rotation={[0, Math.PI / 4, 0]}>
      <boxGeometry args={[2, 1, 1]} />
      <meshStandardMaterial color={'#ff4500'} />
    </mesh>
  );
};

const Home = () => {
  return (
    <div className='relative w-full h-screen overflow-hidden'>
      <img
        src='https://storage.googleapis.com/dala-prod-public-storage/generated-images/d49b081b-1595-41b7-b2ea-87dacba1af7c/hero-background-l60gex5-1765387996260.webp'
        alt='Hero Background'
        className='absolute top-0 left-0 w-full h-full object-cover z-0'
      />
      <div className='absolute top-0 left-0 w-full h-full bg-black bg-opacity-60 z-10'></div>
      <div className='relative z-20 flex flex-col items-center justify-center h-full text-white text-center px-4'>
        <h1 className='text-5xl md:text-7xl font-extrabold tracking-tight mb-4' style={{ textShadow: '2px 2px 8px rgba(0,0,0,0.7)' }}>
          Welcome to Mzuka Drive
        </h1>
        <p className='text-lg md:text-2xl max-w-3xl mx-auto mb-8'>
          Experience the thrill of racing across diverse African landscapes. From bustling cities to serene savannas, your adventure starts now.
        </p>
        <div className='w-full h-64 md:h-80 rounded-lg overflow-hidden' style={{ maxWidth: '600px' }}>
            <Suspense fallback={<div className='text-white'>Loading 3D Model...</div>}>
                <Canvas>
                    <ambientLight intensity={0.5} />
                    <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} />
                    <pointLight position={[-10, -10, -10]} />
                    <CarModel />
                    <OrbitControls enableZoom={false} autoRotate />
                    <PerspectiveCamera makeDefault position={[0, 2, 5]} fov={75} />
                </Canvas>
            </Suspense>
        </div>
        <Link to='/levels'>
          <Button size='lg' className='mt-8 text-lg font-bold bg-primary hover:bg-primary/80 transition-transform transform hover:scale-105'>
            Start Racing
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default Home;