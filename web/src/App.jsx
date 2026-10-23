import { useEffect } from "react";
import {
  Route,
  Routes,
  useLocation,
  useNavigationType,
} from "react-router-dom";

import Header from "./components/Header";
import Diary from "./pages/Diary";
import Home from "./pages/Home";
import Profile from "./pages/Profile";
import Search from "./pages/Search";

// Start each new page at the top, but keep the scroll position on back/forward.
function useScrollToTopOnNavigate() {
  const action = useNavigationType();
  const { pathname } = useLocation();

  useEffect(() => {
    if (action !== "POP") window.scrollTo(0, 0);
  }, [action, pathname]);
}

export default function App() {
  useScrollToTopOnNavigate();

  return (
    <div className="min-h-screen">
      <Header />
      <main className="page-container pb-10">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/search" element={<Search />} />
          <Route path="/diary" element={<Diary />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
      </main>
    </div>
  );
}
