import { Outlet } from "react-router-dom";
import Navbar from "../../components/layout/Navbar";
import { useEffect } from "react";
import Lenis from "lenis";

const MasterLayout = () => {
  useEffect(() => {
    const lenis = new Lenis();

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <>
      <Navbar />
      <main className="w-full min-h-screen">
        <Outlet />
      </main>
    </>
  );
};

export default MasterLayout;
