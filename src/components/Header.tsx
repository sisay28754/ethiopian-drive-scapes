import { Link } from 'react-router-dom';
import { Car } from 'lucide-react';

const Header = () => {
  return (
    <header className='fixed top-0 left-0 right-0 z-50 bg-black bg-opacity-50 backdrop-blur-sm'>
      <nav className='container mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16'>
        <Link to='/' className='flex items-center gap-2 text-2xl font-bold text-white'>
          <Car className='w-8 h-8 text-primary' />
          <h1>Mzuka Drive</h1>
        </Link>
        <div className='flex items-center gap-4'>
          <Link to='/levels' className='text-white hover:text-primary transition-colors'>
            Levels
          </Link>
          <Link to='/#' className='text-white hover:text-primary transition-colors'>
            Garage
          </Link>
          <Link to='/#' className='text-white hover:text-primary transition-colors'>
            Settings
          </Link>
        </div>
      </nav>
    </header>
  );
};

export default Header;