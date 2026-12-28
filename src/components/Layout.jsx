import { Outlet } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';

export default function Layout() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#21211F]">
      <a
        href="#hauptinhalt"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-[#1B7576] focus:px-5 focus:py-3 focus:font-bold focus:text-white"
      >
        Direkt zum Hauptinhalt springen
      </a>
      <Header />
      <main id="hauptinhalt" className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
