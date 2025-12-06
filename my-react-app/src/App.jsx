import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import './App.css';
import '@fortawesome/fontawesome-free/css/all.min.css';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import ScrollToTop from './ScrollToTop';
import Home from './pages/Home';
import AboutUs from './pages/AboutUs';
import ImagePopup from './components/ ImagePopup ';
import Service from './pages/Service';
import Portfolio from './pages/PastManagedProjects';
import UpcomingProject from './pages/UpcomingProject';
import ContactUs from './pages/ContactUs';
import ActiveProjects from './pages/ActiveProjects';

function App() {
  return (
    <Router>
       <ScrollToTop /> 
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about-us" element={<AboutUs />} />
        <Route path="/service" element={<Service />} />
         <Route path="/past-managed-properties" element={<Portfolio />} />
          <Route path="/upcoming-project" element={<UpcomingProject />} />
           <Route path="/active-projects" element={<ActiveProjects />} />
            <Route path="/contact-us" element={<ContactUs />} />
      </Routes>
    </Router>
  );
}

export default App;
