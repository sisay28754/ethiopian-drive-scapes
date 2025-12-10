import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import LevelSelection from './pages/LevelSelection';
import Game from './pages/Game';
import Header from './components/Header';
import { Toaster } from 'sonner';

function App() {
  return (
    <Router>
      <Header />
      <main>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/levels' element={<LevelSelection />} />
          <Route path='/game/:levelId' element={<Game />} />
        </Routes>
      </main>
      <Toaster richColors />
    </Router>
  );
}

export default App;