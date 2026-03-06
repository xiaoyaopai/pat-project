import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import ScrollToTop from './components/ScrollToTop';
import Home from './pages/Home';
import PetDetails from './pages/PetDetails';
import AdoptionForm from './pages/AdoptionForm';
import Discovery from './pages/Discovery';
import Messages from './pages/Messages';
import Profile from './pages/Profile';
import Feedback from './pages/Feedback';
import AboutUs from './pages/AboutUs';
import Agreement from './pages/Agreement';
import MyApplications from './pages/MyApplications';
import MyFavorites from './pages/MyFavorites';
import MyPets from './pages/MyPets';

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/pet/:id" element={<PetDetails />} />
        <Route path="/apply" element={<AdoptionForm />} />
        <Route path="/discovery" element={<Discovery />} />
        <Route path="/messages" element={<Messages />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/feedback" element={<Feedback />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/agreement" element={<Agreement />} />
        <Route path="/my-applications" element={<MyApplications />} />
        <Route path="/my-favorites" element={<MyFavorites />} />
        <Route path="/my-pets" element={<MyPets />} />
      </Routes>
    </Router>
  );
}
