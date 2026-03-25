import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Hero from './components/Hero';
import AcercaDeMi from './components/AcercaDeMi';
import Portafolio from './components/Portafolio';
import Contacto from './components/Contacto';
import './App.css';

function App() {
  const redesSociales = [
    { url: 'https://api.whatsapp.com/send/?phone=51988759363&text&type=phone_number&app_absent=0', icono: 'logo-whatsapp' },
    { url: 'https://www.facebook.com/CervezaApapak', icono: 'logo-facebook' },
    { url: 'https://www.instagram.com/cerveza.apapak/#', icono: 'logo-instagram' },
    { url: 'https://www.tiktok.com/@cerveza.apapak', icono: 'logo-tiktok' }
  ];

  return (
    <div className="roboto-regular">
      <Header redesSociales={redesSociales} />
      
      <Routes>
        <Route path="/" element={<Hero />} />
        <Route path="/acerca-de-mi" element={<AcercaDeMi />} />
        <Route path="/portafolio" element={<Portafolio />} />
        <Route path="/contacto" element={<Contacto />} />
      </Routes>
    </div>
  );
}

export default App;