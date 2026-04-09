import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import Footer from "./common/footer";
import Navbar from "./common/navbar";
import Hero from "./pages/home/hero";
import Aboutus from "./pages/about-us/page";
import Ourventures from "./pages/our-ventures/page";
import Menu from "./pages/menu/page";
import Contactus from "./pages/contact-us/page";
import AdminMessages from "./pages/admin/messages";
import SplashCursor from "./components/magicui/splash-cursor";
import Preloader from "./pages/preloader/preloader";
import TransitionOverlay from "./pages/preloader/transition";
import { AnimatePresence } from "motion/react";
import { useEffect } from "react";
import Lenis from 'lenis'

function App() {
  const location = useLocation();
  const cookies = localStorage.getItem("preloader");

  useEffect(() => {
    // Initialize Lenis
    const lenis = new Lenis({
      duration: 1.2, // Duration of the scroll animation
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Easing function
      lerp: 0.1, // Smooth scrolling (linear interpolation)
    });

    // Update scroll position on each frame
    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    // Cleanup on unmount
    return () => {
      lenis.destroy()};
}, [])

  return (
    <>
      <div className="">
        {!cookies ? (
          <Preloader />
        ) : (
          <>
            <SplashCursor />
            <Navbar />
            <AnimatePresence mode="wait">
              <Routes location={location} key={location.pathname}>
                <Route
                  path="/"
                  element={
                    <TransitionOverlay duration={1}>
                      <Hero />
                    </TransitionOverlay>
                  }
                />
                <Route
                  path="/menu"
                  element={
                    <TransitionOverlay duration={1}>
                      <Menu />
                    </TransitionOverlay>
                  }
                />
                <Route
                  path="/about-us"
                  element={
                    <TransitionOverlay duration={1}>
                      <Aboutus />
                    </TransitionOverlay>
                  }
                />
                <Route
                  path="/our-ventures"
                  element={
                    <TransitionOverlay duration={1}>
                      <Ourventures />
                    </TransitionOverlay>
                  }
                />
                <Route
                  path="/contact-us"
                  element={
                    <TransitionOverlay duration={1}>
                      <Contactus />
                    </TransitionOverlay>
                  }
                />
                <Route
                  path="/admin"
                  element={
                    <TransitionOverlay duration={1}>
                      <AdminMessages />
                    </TransitionOverlay>
                  }
                />
                <Route path="/admin/messages" element={<Navigate to="/admin" replace />} />
              </Routes>
              <Footer />
            </AnimatePresence>
          </>
        )}
      </div>
    </>
  );
}

export default App;
