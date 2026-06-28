import { RouterProvider } from "react-router-dom";
import { routes } from "./routes/routes";
import { useEffect } from "react";
import AOS from "aos";
import SplashScreen from "./components/layout/SplashScreen";
import ScrollToTop from "./components/layout/ScrollToTop";

function App() {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      easing: "ease-out-cubic",
      once: true,
    });
  }, []);

  return (
    <>
      <SplashScreen />
      <ScrollToTop />
      <RouterProvider router={routes} />
    </>
  );
}

export default App;
