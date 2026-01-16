import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './componets/Layout';


const Home = lazy(() => import('./pages/Paginas').then(module => ({ default: module.Home })));
const About = lazy(() => import('./pages/Paginas').then(module => ({ default: module.About })));
const Contact = lazy(() => import('./pages/Paginas').then(module => ({ default: module.Contact })));
const NotFound = lazy(() => import('./pages/Paginas').then(module => ({ default: module.NotFound })));
const UserProfile = lazy(() => import('./pages/Profile'));

function App() {
  return (
  
    <BrowserRouter>

      <Suspense fallback={<div>Carregando página...</div>}>
        <Routes>
          
          
          <Route path="/" element={<Layout />}>
            
            <Route index element={<Home />} />
            <Route path="about" element={<About />} />
            <Route path="contact" element={<Contact />} />
            
            
            <Route path="user/:id" element={<UserProfile />} />
            
           
            <Route path="*" element={<NotFound />} />
            
          </Route>

        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

export default App;