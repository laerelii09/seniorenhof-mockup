import { Outlet } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import BackToTop from './BackToTop';

export default function Layout() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#21211F]">
      <button
        type="button"
        onClick={() => {
          const main = document.getElementById('hauptinhalt');
          if (main) {
            main.focus();
            main.scrollIntoView({ behavior: 'smooth' });
          }
        }}
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-sm focus:bg-[#1B7576] focus:px-5 focus:py-3 focus:font-semibold focus:text-white"
      >
        Direkt zum Hauptinhalt springen
      </button>
      <Header />
      <main id="hauptinhalt" tabIndex={-1} className="flex-1 outline-none">
        <Outlet />
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}
