import { Link } from 'react-router-dom';
import { levels } from '@/lib/data';
import { Button } from '@/components/ui/button';

const LevelSelection = () => {
  return (
    <div className='min-h-screen bg-gray-900 text-white pt-24 px-4 sm:px-6 lg:px-8'>
      <div className='max-w-7xl mx-auto'>
        <h1 className='text-4xl font-bold text-center mb-12'>Select a Level</h1>
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8'>
          {levels.map((level) => (
            <div key={level.id} className='bg-gray-800 rounded-lg overflow-hidden shadow-lg hover:shadow-primary/50 transition-shadow duration-300 transform hover:-translate-y-2'>
              <img src={level.image} alt={level.name} className='w-full h-48 object-cover' />
              <div className='p-6'>
                <h2 className='text-2xl font-bold mb-2'>{level.name}</h2>
                <p className='text-gray-400 mb-1'>Environment: {level.environment}</p>
                <p className='text-gray-400 mb-4'>Difficulty: {level.difficulty}</p>
                <Link to={`/game/${level.id}`}>
                  <Button className='w-full bg-primary hover:bg-primary/80'>Play</Button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LevelSelection;