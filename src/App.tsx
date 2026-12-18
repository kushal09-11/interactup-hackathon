import { Suspense, lazy } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { ThemeProvider } from './context/ThemeContext';
import { ToastProvider } from './context/ToastContext';
import { PersonaProvider } from './context/PersonaContext';
import { AuthProvider } from './context/AuthContext';
import { AppShell } from './components/layout/AppShell';

const HomePage = lazy(() => import('./pages/HomePage').then((m) => ({ default: m.HomePage })));
const InitiativesPage = lazy(() => import('./pages/InitiativesPage').then((m) => ({ default: m.InitiativesPage })));
const FaqPage = lazy(() => import('./pages/FaqPage').then((m) => ({ default: m.FaqPage })));

const SpeakBoothPage = lazy(() => import('./pages/SpeakBoothPage').then((m) => ({ default: m.SpeakBoothPage })));
const StreakArenaPage = lazy(() => import('./pages/StreakArenaPage').then((m) => ({ default: m.StreakArenaPage })));
const VerifyCertificatePage = lazy(() =>
  import('./pages/VerifyCertificatePage').then((m) => ({ default: m.VerifyCertificatePage }))
);
const LinkedInBuilderPage = lazy(() =>
  import('./pages/LinkedInBuilderPage').then((m) => ({ default: m.LinkedInBuilderPage }))
);
const FindYourCirclePage = lazy(() =>
  import('./pages/FindYourCirclePage').then((m) => ({ default: m.FindYourCirclePage }))
);

const LiveProjectsPage = lazy(() => import('./pages/LiveProjectsPage').then((m) => ({ default: m.LiveProjectsPage })));
const CollegesPage = lazy(() => import('./pages/CollegesPage').then((m) => ({ default: m.CollegesPage })));
const PartnerPage = lazy(() => import('./pages/PartnerPage').then((m) => ({ default: m.PartnerPage })));
const ImmersionPage = lazy(() => import('./pages/ImmersionPage').then((m) => ({ default: m.ImmersionPage })));
const ImpactPage = lazy(() => import('./pages/ImpactPage').then((m) => ({ default: m.ImpactPage })));

const EventsPage = lazy(() => import('./pages/EventsPage').then((m) => ({ default: m.EventsPage })));
const GalleryPage = lazy(() => import('./pages/GalleryPage').then((m) => ({ default: m.GalleryPage })));
const AnnouncementsPage = lazy(() => import('./pages/AnnouncementsPage').then((m) => ({ default: m.AnnouncementsPage })));
const CommitteePage = lazy(() => import('./pages/CommitteePage').then((m) => ({ default: m.CommitteePage })));
const StartupPage = lazy(() => import('./pages/StartupPage').then((m) => ({ default: m.StartupPage })));
const MindNutrientsPage = lazy(() => import('./pages/MindNutrientsPage').then((m) => ({ default: m.MindNutrientsPage })));
const LoginPage = lazy(() => import('./pages/LoginPage').then((m) => ({ default: m.LoginPage })));
const PortalPage = lazy(() => import('./pages/PortalPage').then((m) => ({ default: m.PortalPage })));
const AdminPage = lazy(() => import('./pages/AdminPage').then((m) => ({ default: m.AdminPage })));

function RouteFallback() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 flex items-center justify-center">
      <div className="flex items-center gap-3 text-sm font-semibold text-[var(--text-muted)]">
        <span className="w-4 h-4 rounded-full border-2 border-cyan-400 border-t-transparent animate-spin" />
        Loading page...
      </div>
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <ToastProvider>
          <AuthProvider>
            <PersonaProvider>
              <BrowserRouter>
                <AppShell>
                  <Suspense fallback={<RouteFallback />}>
                    <Routes>
                      {/* Core & Brand */}
                      <Route path="/" element={<HomePage />} />
                      <Route path="/initiatives" element={<InitiativesPage />} />
                      <Route path="/faq" element={<FaqPage />} />

                      {/* Interactive Skill Studio */}
                      <Route path="/speak-booth" element={<SpeakBoothPage />} />
                      <Route path="/booth" element={<Navigate to="/speak-booth" replace />} />
                      <Route path="/streak-arena" element={<StreakArenaPage />} />
                      <Route path="/verify" element={<VerifyCertificatePage />} />
                      <Route path="/verify/:id" element={<VerifyCertificatePage />} />
                      <Route path="/linkedin-builder" element={<LinkedInBuilderPage />} />
                      <Route path="/find-your-circle" element={<FindYourCirclePage />} />

                      {/* Partnerships, Programs & Impact */}
                      <Route path="/live-projects" element={<LiveProjectsPage />} />
                      <Route path="/colleges" element={<CollegesPage />} />
                      <Route path="/partner" element={<PartnerPage />} />
                      <Route path="/immersion" element={<ImmersionPage />} />
                      <Route path="/impact" element={<ImpactPage />} />

                      {/* Community Hub & Portal */}
                      <Route path="/events" element={<EventsPage />} />
                      <Route path="/gallery" element={<GalleryPage />} />
                      <Route path="/announcements" element={<AnnouncementsPage />} />
                      <Route path="/committee" element={<CommitteePage />} />
                      <Route path="/startup" element={<StartupPage />} />
                      <Route path="/mind-nutrients" element={<MindNutrientsPage />} />
                      <Route path="/login" element={<LoginPage />} />
                      <Route path="/portal/*" element={<PortalPage />} />
                      <Route path="/admin/*" element={<AdminPage />} />

                      {/* Fallback */}
                      <Route path="*" element={<Navigate to="/" replace />} />
                    </Routes>
                  </Suspense>
                </AppShell>
              </BrowserRouter>
            </PersonaProvider>
          </AuthProvider>
        </ToastProvider>
      </ThemeProvider>
    </MotionConfig>
  );
}
