import './styles/restaurant.css';
import { lazy, Suspense } from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import { RestaurantProvider } from './context/RestaurantProvider';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Home from './pages/Home';
const Menu = lazy(() => import('./pages/Menu'));
const About = lazy(() => import('./pages/About'));
const Cart = lazy(() => import('./pages/Cart'));
const Favorites = lazy(() => import('./pages/Favorites'));
const Contact = lazy(() => import('./pages/Contact'));
const NotFound = lazy(() => import('./pages/NotFound'));

function App() {
  return (
    <RestaurantProvider>
      <Router>
        <div className="flex min-h-screen flex-col bg-[#111111]">
          <Navbar />
          <main className="flex-1">
            <Suspense
              fallback={
                <div
                  role="status"
                  className="flex min-h-[60vh] items-center justify-center"
                >
                  <div className="flex flex-col items-center gap-4">
                    <div
                      aria-hidden="true"
                      className="h-10 w-10 animate-spin rounded-full border-4 border-orange-500/20 border-t-orange-500"
                    />
                    <span className="text-sm text-gray-400">
                      Cargando...
                    </span>
                  </div>
                </div>
              }
            >
              <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/menu" element={<Menu />} />
              <Route path="/nosotros" element={<About />} />
              <Route path="/carrito" element={<Cart />} />
              <Route path="/favoritos" element={<Favorites />} />
              <Route path="/contacto" element={<Contact />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
            </Suspense>
          </main>
          <Footer />
        </div>
      </Router>
    </RestaurantProvider>
  );
}

export default App;
