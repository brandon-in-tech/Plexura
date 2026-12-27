import React from 'react';
import { Routes, Route } from 'react-router-dom';
import App from './App.jsx';
import Services from './services.jsx';
import PrivacyPolicy from './pages/PrivacyPolicy.jsx';
import TermsOfService from './pages/TermsOfService.jsx';
import RouteMetadata from './seo/RouteMetadata.jsx';

// Shared by the browser (main.jsx) and the build step (entry-server.jsx).
export default function AppRoutes() {
  return (
    <>
      <RouteMetadata />
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/services" element={<Services />} />
        <Route path="/privacy" element={<PrivacyPolicy />} />
        <Route path="/terms" element={<TermsOfService />} />
      </Routes>
    </>
  );
}
