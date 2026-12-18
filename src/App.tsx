import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { ToastProvider } from './context/ToastContext';
import { PersonaProvider } from './context/PersonaContext';
import { AppShell } from './components/layout/AppShell';

// Module 1: Brand Shell & Home Experience
import { HomePage } from './pages/HomePage';
import { InitiativesPage } from './pages/InitiativesPage';
import { FaqPage } from './pages/FaqPage';

// Module 2: Interactive Skill Tools Studio
import { SpeakBoothPage } from './pages/SpeakBoothPage';
import { StreakArenaPage } from './pages/StreakArenaPage';
import { VerifyCertificatePage } from './pages/VerifyCertificatePage';
import { LinkedInBuilderPage } from './pages/LinkedInBuilderPage';
import { FindYourCirclePage } from './pages/FindYourCirclePage';

// Module 3: Partnerships, Programs & Impact
import { LiveProjectsPage } from './pages/LiveProjectsPage';
import { CollegesPage } from './pages/CollegesPage';
import { PartnerPage } from './pages/PartnerPage';
import { ImmersionPage } from './pages/ImmersionPage';
import { ImpactPage } from './pages/ImpactPage';

// Module 4 & 5: Complete interactup.in Community Hub, Portal & Admin
import { EventsPage } from './pages/EventsPage';
import { GalleryPage } from './pages/GalleryPage';
import { AnnouncementsPage } from './pages/AnnouncementsPage';
import { CommitteePage } from './pages/CommitteePage';
import { StartupLabPage } from './pages/StartupLabPage';
import { MindNutrientsPage } from './pages/MindNutrientsPage';
import { MemberPortalPage } from './pages/MemberPortalPage';
import { AdminConsolePage } from './pages/AdminConsolePage';

export default function App() {
  return (
    <ThemeProvider>
      <ToastProvider>
        <PersonaProvider>
          <BrowserRouter>
            <AppShell>
              <Routes>
                {/* Module 1 */}
                <Route path="/" element={<HomePage />} />
                <Route path="/initiatives" element={<InitiativesPage />} />
                <Route path="/faq" element={<FaqPage />} />

                {/* Module 2 */}
                <Route path="/speak-booth" element={<SpeakBoothPage />} />
                <Route path="/booth" element={<Navigate to="/speak-booth" replace />} />
                <Route path="/streak-arena" element={<StreakArenaPage />} />
                <Route path="/verify" element={<VerifyCertificatePage />} />
                <Route path="/verify/:id" element={<VerifyCertificatePage />} />
                <Route path="/linkedin-builder" element={<LinkedInBuilderPage />} />
                <Route path="/find-your-circle" element={<FindYourCirclePage />} />

                {/* Module 3 */}
                <Route path="/live-projects" element={<LiveProjectsPage />} />
                <Route path="/colleges" element={<CollegesPage />} />
                <Route path="/partner" element={<PartnerPage />} />
                <Route path="/immersion" element={<ImmersionPage />} />
                <Route path="/impact" element={<ImpactPage />} />

                {/* Module 4 & 5 — Live interactup.in Features */}
                <Route path="/events" element={<EventsPage />} />
                <Route path="/gallery" element={<GalleryPage />} />
                <Route path="/announcements" element={<AnnouncementsPage />} />
                <Route path="/committee" element={<CommitteePage />} />
                <Route path="/startup" element={<StartupLabPage />} />
                <Route path="/mind-nutrients" element={<MindNutrientsPage />} />
                <Route path="/login" element={<Navigate to="/portal" replace />} />
                <Route path="/portal/*" element={<MemberPortalPage />} />
                <Route path="/admin/*" element={<AdminConsolePage />} />

                {/* Fallback */}
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </AppShell>
          </BrowserRouter>
        </PersonaProvider>
      </ToastProvider>
    </ThemeProvider>
  );
}
