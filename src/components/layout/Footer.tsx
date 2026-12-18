import { lazy } from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle, ArrowUpRight } from 'lucide-react';
import { LinkedInIcon, InstagramIcon } from '../ui/BrandIcons';
import { EXTERNAL_LINKS } from '../../data/home';
import { MoltenFooterShell } from '../motion/MoltenInk';
import { Safe3DContainer } from '../three/Safe3DCanvas';

const FooterPrism3D = lazy(() => import('../three/FooterPrism3D'));

export function Footer() {
  return (
    <MoltenFooterShell
      signoff="SPEAK UP"
      handVisual={
        <Safe3DContainer fallback={null}>
          <FooterPrism3D />
        </Safe3DContainer>
      }
    >
      <div className="grid grid-cols-1 md:grid-cols-12 gap-10 border-t border-[#f6d400]/25 pt-10">
        {/* Brand Column */}
        <div className="md:col-span-4 space-y-4">
          <Link to="/" className="inline-flex items-center gap-3">
            <img
              src="/assets/images/logo.png"
              alt="InteractUp Logo"
              className="w-10 h-10 rounded-xl object-contain bg-[#171715] p-1 border border-[#f6d400]/40"
            />
            <div>
              <span className="font-heading font-extrabold text-xl tracking-tight text-[#f6d400]">
                Interact<span className="font-script text-2xl font-bold ml-0.5">Up</span>
              </span>
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#f6d400]/65">
                Global Speaking &amp; Leadership Ecosystem
              </p>
            </div>
          </Link>
          <p className="text-sm text-[#f1ecd0]/80 max-w-md leading-relaxed">
            A 100% free global community of 6,000+ student builders, working professionals, and founders across 45+ campuses—conquering stage fear, executing live industry projects, and growing beyond limits.
          </p>
          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <a
              href={EXTERNAL_LINKS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-[#f6d400]/45 text-[11px] font-bold uppercase tracking-wider text-[#f6d400] hover:bg-[#f6d400] hover:text-[#0d0d0d] transition-colors"
            >
              <LinkedInIcon className="w-3.5 h-3.5" /> LinkedIn
            </a>
            <a
              href={EXTERNAL_LINKS.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-[#f6d400]/45 text-[11px] font-bold uppercase tracking-wider text-[#f6d400] hover:bg-[#f6d400] hover:text-[#0d0d0d] transition-colors"
            >
              <InstagramIcon className="w-3.5 h-3.5" /> Instagram
            </a>
            <a
              href={EXTERNAL_LINKS.whatsappCommunity}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#f6d400] text-[#0d0d0d] text-[11px] font-bold uppercase tracking-wider hover:bg-[#9ff27a] transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5" /> Join WhatsApp
            </a>
          </div>
        </div>

        {/* Skill Tools */}
        <div className="md:col-span-2 space-y-3">
          <h4 className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#f6d400]/60">
            Skill Tools
          </h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/speak-booth" className="text-[#f1ecd0]/85 hover:text-[#f6d400] transition-colors">30s Speaker Booth</Link></li>
            <li><Link to="/streak-arena" className="text-[#f1ecd0]/85 hover:text-[#f6d400] transition-colors">Streak Arena</Link></li>
            <li><Link to="/linkedin-builder" className="text-[#f1ecd0]/85 hover:text-[#f6d400] transition-colors">LinkedIn Builder</Link></li>
            <li><Link to="/find-your-circle" className="text-[#f1ecd0]/85 hover:text-[#f6d400] transition-colors">Find Your Circle</Link></li>
            <li><Link to="/portal" className="text-[#f1ecd0]/85 hover:text-[#f6d400] transition-colors">Member Portal</Link></li>
          </ul>
        </div>

        {/* Community */}
        <div className="md:col-span-2 space-y-3">
          <h4 className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#f6d400]/60">
            Community
          </h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/events" className="text-[#f1ecd0]/85 hover:text-[#f6d400] transition-colors">Events &amp; Showcases</Link></li>
            <li><Link to="/gallery" className="text-[#f1ecd0]/85 hover:text-[#f6d400] transition-colors">Event Gallery</Link></li>
            <li><Link to="/announcements" className="text-[#f1ecd0]/85 hover:text-[#f6d400] transition-colors">Announcements</Link></li>
            <li><Link to="/committee" className="text-[#f1ecd0]/85 hover:text-[#f6d400] transition-colors">Core Committee</Link></li>
            <li><Link to="/startup" className="text-[#f1ecd0]/85 hover:text-[#f6d400] transition-colors">Startup Launchpad</Link></li>
            <li><Link to="/mind-nutrients" className="text-[#f1ecd0]/85 hover:text-[#f6d400] transition-colors">Mind Nutrients</Link></li>
          </ul>
        </div>

        {/* Programs */}
        <div className="md:col-span-2 space-y-3">
          <h4 className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#f6d400]/60">
            Programs
          </h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/initiatives" className="text-[#f1ecd0]/85 hover:text-[#f6d400] transition-colors">13 Initiatives</Link></li>
            <li><Link to="/live-projects" className="text-[#f1ecd0]/85 hover:text-[#f6d400] transition-colors">Live Projects</Link></li>
            <li><Link to="/colleges" className="text-[#f1ecd0]/85 hover:text-[#f6d400] transition-colors">College Chapters</Link></li>
            <li><Link to="/immersion" className="text-[#f1ecd0]/85 hover:text-[#f6d400] transition-colors">Delhi Immersion</Link></li>
            <li><Link to="/impact" className="text-[#f1ecd0]/85 hover:text-[#f6d400] transition-colors">Impact Report</Link></li>
          </ul>
        </div>

        {/* Direct Contact */}
        <div className="md:col-span-2 space-y-3">
          <h4 className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#f6d400]/60">
            Query Desk
          </h4>
          <a
            href={EXTERNAL_LINKS.whatsappDirect}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col p-3.5 rounded-2xl bg-[#f6d400]/10 border border-[#f6d400]/45 hover:bg-[#f6d400] hover:text-[#0d0d0d] transition-colors group"
          >
            <span className="text-xs font-extrabold uppercase tracking-wider inline-flex items-center justify-between">
              WhatsApp <ArrowUpRight className="w-3.5 h-3.5" />
            </span>
            <span className="text-[11px] opacity-80 mt-0.5">{EXTERNAL_LINKS.whatsappPhoneDisplay}</span>
          </a>
          <Link
            to="/faq"
            className="inline-block text-xs font-bold uppercase tracking-wider text-[#f6d400]/80 hover:text-[#f6d400] transition-colors"
          >
            Speaking FAQ →
          </Link>
          <Link
            to="/admin"
            className="block text-[11px] font-bold uppercase tracking-wider text-[#f6d400]/60 hover:text-[#f6d400] transition-colors"
          >
            Admin Console →
          </Link>
        </div>
      </div>

      <div className="border-t border-[#f6d400]/20 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#f6d400]/70">
        <span>&copy; 2026 InteractUp Community</span>
        <span>Speaking &bull; Debate &bull; Live Projects &bull; Global Meets</span>
        <span>Molten Ink 3D Edition</span>
      </div>
    </MoltenFooterShell>
  );
}
