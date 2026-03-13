import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './Components/Home'; // Correct case
import OurBusinesses from './Components/OurBusinesses'; 
import Career from './Components/Career';       
import ContactUs from './Components/ContactUs';  
import './App.css';
import WhoWeAre from './Components/WhoWeAre';
import TradeServicesPage from './Components/TradeServicesPage';
import RealEstateDevelopment from './Components/RealEstateDevelopment';
import ExportImport from './Components/ExportImport';
import AgroFarming from './Components/AgroFarming';
import InfraStructure from './Components/InfraStructure';
import Construction from './Components/Construction';
import Warehousing from './Components/Warehousing';
import Carting from './Components/Carting';
import Layout from './Components/Layout';
import BabujiTributePage from './Components/BabujiTributePage';
import SuranaAsSocial from './Components/SuranaAsSocial';
import SingleSocialDetail from './Components/SingleSocialDetail';
import SocialWorkSlider from './Components/SocialWorkSlider';


function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout><Home /></Layout>} />

        <Route path="/who-we-are" element={<Layout><WhoWeAre /></Layout>} />

        <Route path="/our-businesses" element={<Layout><OurBusinesses /></Layout>} />
        <Route path="/trade-services" element={<Layout><TradeServicesPage /></Layout>} />     
        <Route path="/realestatedevelopment" element={<Layout><RealEstateDevelopment /></Layout>} />
        <Route path="/export-import" element={<Layout><ExportImport /></Layout>} />
        <Route path="/agro-farming" element={<Layout><AgroFarming /></Layout>} />         
        <Route path="/infrastructure" element={<Layout><InfraStructure /></Layout>} />
        <Route path="/construction" element={<Layout><Construction /></Layout>} />
        <Route path="/warehousing" element={<Layout><Warehousing /></Layout>} />
        <Route path="/carting" element={<Layout><Carting /></Layout>} />

        <Route path="/what-we-do" element={<Layout><SuranaAsSocial /></Layout>} />
        <Route path="/social/:slug" element={<Layout><SingleSocialDetail /></Layout>} />
        <Route path="/social-slider" element={<Layout><SocialWorkSlider /></Layout>} />

        <Route path="/career" element={<Layout><Career /></Layout>} />
        <Route path="/contact-us" element={<Layout><ContactUs /></Layout>} />
         <Route path="/babuji-tribute-page" element={<Layout><BabujiTributePage/></Layout>} />
      </Routes>
    </Router>
  );
}

export default App;
