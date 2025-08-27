import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Route, Routes } from 'react-router';
import MainLayout from './components/layouts/main.tsx';
import './index.css';
import Home from './routes/home/index.tsx';
import RunningClockPage from './routes/running-clock';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="running-clock" element={<RunningClockPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>
);
