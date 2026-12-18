import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, MessageCircle } from 'lucide-react';
import { LinkedInIcon, InstagramIcon } from '../ui/BrandIcons';
import { EXTERNAL_LINKS, FAQS } from '../../data/home';
import { Badge, Button, Card } from '../ui';

export function FaqSection({ compactHeader = false }: { compactHeader?: boolean }) {
  const [openId, setOpenId] = useState<string>(FAQS[0].id);

  return (
    <section className="space-y-8" id="faq">
      {!compactHeader && (
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <Badge tone="violet">Public Speaking Guide &amp; FAQ</Badge>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[var(--text-primary)]">
            LEARN &amp; PRACTICE PUBLIC SPEAKING GLOBALLY
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-secondary)]">
            Everything you need to start conquering stage fear, building fluency, and speaking confidently on any global stage.
          </p>
        </div>
      )}

      <div className="max-w-4xl mx-auto space-y-3">
        {FAQS.map((faq) => {
          const isOpen = openId === faq.id;
          return (
            <Card key={faq.id} className="p-0 overflow-hidden">
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenId(isOpen ? '' : faq.id)}
                className="w-full px-5 sm:px-6 py-4 sm:py-5 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-[var(--bg-subtle)]/50 transition-colors"
              >
                <div className="space-y-1">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-400">{faq.tag}</span>
                  <h3 className="text-sm sm:text-base font-bold text-[var(--text-primary)]">{faq.question}</h3>
                </div>
                <ChevronDown
                  className={`w-5 h-5 text-[var(--text-muted)] shrink-0 transition-transform duration-200 ${
                    isOpen ? 'rotate-180 text-cyan-400' : ''
                  }`}
                />
              </button>

              <AnimatePresence>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden"
                  >
                    <p className="px-5 sm:px-6 pb-5 pt-1 text-sm text-[var(--text-secondary)] leading-relaxed border-t border-[var(--border-subtle)]">
                      {faq.answer}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </Card>
          );
        })}
      </div>

      {/* Connect Banner */}
      <Card className="max-w-4xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-5 bg-gradient-to-r from-violet-600/15 via-cyan-500/10 to-emerald-500/15">
        <div>
          <h3 className="text-lg font-bold text-[var(--text-primary)]">Connect With InteractUp</h3>
          <p className="text-xs sm:text-sm text-[var(--text-secondary)] mt-1">
            Official community updates, live project announcements &amp; campus highlights.
          </p>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <Button variant="outline" size="sm" href={EXTERNAL_LINKS.linkedin} target="_blank" rel="noopener noreferrer">
            <LinkedInIcon className="w-4 h-4 text-cyan-400" /> LinkedIn
          </Button>
          <Button variant="outline" size="sm" href={EXTERNAL_LINKS.instagram} target="_blank" rel="noopener noreferrer">
            <InstagramIcon className="w-4 h-4 text-rose-400" /> Instagram
          </Button>
          <Button variant="secondary" size="sm" href={EXTERNAL_LINKS.whatsappDirect} target="_blank" rel="noopener noreferrer">
            <MessageCircle className="w-4 h-4" /> {EXTERNAL_LINKS.whatsappPhoneDisplay}
          </Button>
        </div>
      </Card>
    </section>
  );
}
