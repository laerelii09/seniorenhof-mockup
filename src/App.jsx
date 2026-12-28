import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import ScrollToTop from './components/ScrollToTop';
import HomePage from './pages/HomePage';
import AktuellesPage from './pages/AktuellesPage';
import UeberUnsPage from './pages/UeberUnsPage';
import StandortePage from './pages/StandortePage';
import PflegtLaebePage from './pages/PflegtLaebePage';
import PflegtSchaffaePage from './pages/PflegtSchaffaePage';
import KontaktPage from './pages/KontaktPage';
import LegalPage from './pages/LegalPage';

function NotFoundPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6">
      <span className="inline-block rounded-full bg-[#FEF4E7] px-4 py-1 text-sm font-bold text-[#A65604]">
        Seite nicht gefunden
      </span>
      <h1 className="mt-4 text-3xl font-extrabold text-[#1B7576] sm:text-4xl">
        Diese Seite existiert leider nicht
      </h1>
      <p className="mt-3 text-lg text-[#525450]">
        Möglicherweise wurde der Link geändert. Über unsere Startseite finden Sie schnell zum
        gesuchten Angebot.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <Link to="/" className="btn-primary">
          Zur Startseite
        </Link>
        <Link to="/kontakt" className="btn-outline">
          Kontakt aufnehmen
        </Link>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />

          {/* Aktuelles */}
          <Route path="/aktuelles" element={<AktuellesPage section="uebersicht" />} />
          <Route path="/aktuelles/news" element={<AktuellesPage section="news" />} />
          <Route
            path="/aktuelles/veranstaltungen"
            element={<AktuellesPage section="veranstaltungen" />}
          />
          <Route
            path="/aktuelles/freie-stellen"
            element={<AktuellesPage section="freie-stellen" />}
          />
          <Route
            path="/aktuelles/freie-angebote"
            element={<AktuellesPage section="freie-angebote" />}
          />

          {/* Über uns */}
          <Route path="/ueber-uns" element={<UeberUnsPage section="uebersicht" />} />
          <Route path="/ueber-uns/philosophie" element={<UeberUnsPage section="philosophie" />} />
          <Route path="/ueber-uns/geschichte" element={<UeberUnsPage section="geschichte" />} />
          <Route path="/ueber-uns/traegerschaft" element={<UeberUnsPage section="traegerschaft" />} />
          <Route path="/ueber-uns/team" element={<UeberUnsPage section="team" />} />
          <Route
            path="/ueber-uns/bewohner-gemeinschaften"
            element={<UeberUnsPage section="bewohner-gemeinschaften" />}
          />

          {/* Standorte */}
          <Route path="/standorte" element={<StandortePage section="uebersicht" />} />
          <Route
            path="/standorte/seniorenhof-iffwil"
            element={<StandortePage section="seniorenhof-iffwil" />}
          />
          <Route
            path="/standorte/seniorenhuus-moosseedorf"
            element={<StandortePage section="seniorenhuus-moosseedorf" />}
          />
          <Route
            path="/standorte/verbund-pflegt-laebe"
            element={<StandortePage section="verbund-pflegt-laebe" />}
          />

          {/* PFLEGT LÄBE */}
          <Route path="/pflegt-laebe" element={<PflegtLaebePage section="uebersicht" />} />
          <Route
            path="/pflegt-laebe/pflege-betreuung"
            element={<PflegtLaebePage section="pflege-betreuung" />}
          />
          <Route
            path="/pflegt-laebe/betreutes-wohnen"
            element={<PflegtLaebePage section="betreutes-wohnen" />}
          />
          <Route
            path="/pflegt-laebe/tagesgastangebot"
            element={<PflegtLaebePage section="tagesgastangebot" />}
          />
          <Route
            path="/pflegt-laebe/ferien-schnupperaufenthalt"
            element={<PflegtLaebePage section="ferien-schnupperaufenthalt" />}
          />
          <Route
            path="/pflegt-laebe/alltagsgestaltung"
            element={<PflegtLaebePage section="alltagsgestaltung" />}
          />
          <Route
            path="/pflegt-laebe/gesundheit-wohlfuehlergaenzungen"
            element={<PflegtLaebePage section="gesundheit-wohlfuehlergaenzungen" />}
          />
          <Route
            path="/pflegt-laebe/tierisches"
            element={<PflegtLaebePage section="tierisches" />}
          />
          <Route
            path="/pflegt-laebe/kaffee-gastronomie"
            element={<PflegtLaebePage section="kaffee-gastronomie" />}
          />

          {/* PFLEGT SCHAFFÄ */}
          <Route path="/pflegt-schaffae" element={<PflegtSchaffaePage section="uebersicht" />} />
          <Route
            path="/pflegt-schaffae/arbeitgeberin"
            element={<PflegtSchaffaePage section="arbeitgeberin" />}
          />
          <Route
            path="/pflegt-schaffae/freie-stellen"
            element={<PflegtSchaffaePage section="freie-stellen" />}
          />
          <Route
            path="/pflegt-schaffae/pensionierte-wiedereinsteigerinnen"
            element={<PflegtSchaffaePage section="pensionierte-wiedereinsteigerinnen" />}
          />
          <Route
            path="/pflegt-schaffae/praktikum"
            element={<PflegtSchaffaePage section="praktikum" />}
          />
          <Route
            path="/pflegt-schaffae/lehrstellen"
            element={<PflegtSchaffaePage section="lehrstellen" />}
          />
          <Route
            path="/pflegt-schaffae/freiwilligenarbeit"
            element={<PflegtSchaffaePage section="freiwilligenarbeit" />}
          />

          {/* Kontakt & Rechtliches */}
          <Route path="/kontakt" element={<KontaktPage />} />
          <Route path="/impressum" element={<LegalPage type="impressum" />} />
          <Route path="/datenschutz" element={<LegalPage type="datenschutz" />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
