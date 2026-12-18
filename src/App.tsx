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

// Member 2 (Friend) Module 4 & 5 Handoff Stubs
import { ModuleHandoffPage } from './pages/ModuleHandoffPage';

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

                {/* Module 4 & 5 Stubs (Member 2 Scope) */}
                <Route path="/events" element={<ModuleHandoffPage routePath="/events" />} />
                <Route path="/gallery" element={<ModuleHandoffPage routePath="/gallery" />} />
                <Route path="/announcements" element={<ModuleHandoffPage routePath="/announcements" />} />
                <Route path="/committee" element={<ModuleHandoffPage routePath="/committee" />} />
                <Route path="/startup" element={<ModuleHandoffPage routePath="/startup" />} />
                <Route path="/mind-nutrients" element={<ModuleHandoffPage routePath="/mind-nutrients" />} />
                <Route path="/login" element={<ModuleHandoffPage routePath="/portal" />} />
                <Route path="/portal/*" element={<ModuleHandoffPage routePath="/portal" />} />
                <Route path="/admin/*" element={<ModuleHandoffPage routePath="/admin" />} />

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
