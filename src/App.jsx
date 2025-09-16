import React from 'react';
import { BrowserRouter as Router, Routes, Route, Outlet } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import ProfilePage from './pages/ProfilePage';
import MessagesPage from './pages/MessagesPage';
import NotificationsPage from './pages/NotificationsPage';

const Layout = () => {
  return (
    <div className="bg-gray-100 min-h-screen">
      <Navbar />
      <main className="pt-20">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="profile" element={<ProfilePage />} />

          <Route path="messages" element={<MessagesPage />} />

          <Route path="notifications" element={<NotificationsPage />} />
          
          <Route path="friends" element={<div className="pt-20 text-center">Friends Page</div>} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;