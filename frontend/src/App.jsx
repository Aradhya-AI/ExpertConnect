import { Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import BookingPage from "./pages/BookingPage.jsx";
import ExpertDetailPage from "./pages/ExpertDetailPage.jsx";
import ExpertListPage from "./pages/ExpertListPage.jsx";
import MyBookingsPage from "./pages/MyBookingsPage.jsx";

const App = () => {
  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <main className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <Routes>
          <Route path="/" element={<ExpertListPage />} />
          <Route path="/experts/:id" element={<ExpertDetailPage />} />
          <Route path="/book/:id" element={<BookingPage />} />
          <Route path="/my-bookings" element={<MyBookingsPage />} />
        </Routes>
      </main>
    </div>
  );
};

export default App;
