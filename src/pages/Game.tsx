import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Text } from '@react-three/drei';
import { useParams } from 'react-router-dom';

// Placeholder for the game scene
const GameScene = () => {
    return (
        <mesh>
            <boxGeometry />
            <meshStandardMaterial color='orange' />
        </mesh>
    );
}

const Game = () => {
  const { levelId } = useParams();

  return (
    <div className='w-full h-screen bg-gray-900'>
      {/* Top UI Bar */}
      <div className='absolute top-0 left-0 right-0 z-10 flex justify-between items-center p-4 text-white bg-black bg-opacity-30'>
        <div>
            <p className='font-bold text-xl'>Level {levelId}</p>
        </div>
        <div>
            <p className='font-mono text-xl'>Speed: 0 km/h</p>
        </div>
        <div>
            {/* Minimap placeholder */}
            <div className='w-24 h-24 bg-gray-800 border-2 border-gray-500 rounded-full'></div>
        </div>
      </div>
      <Canvas>
        <Suspense fallback={null}>
          <ambientLight intensity={0.5} />
          <spotLight position={[10, 15, 10]} angle={0.3} />
          <Text color='white' anchorX='center' anchorY='middle' fontSize={1}>
            Game Level {levelId}
          </Text>
          <GameScene />
          <OrbitControls />
        </Suspense>
      </Canvas>
    </div>
  );
};

export default Game;