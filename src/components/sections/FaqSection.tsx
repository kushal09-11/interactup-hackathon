import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, MessageCircle } from 'lucide-react';
import { LinkedInIcon, InstagramIcon } from '../ui/BrandIcons';
import { EXTERNAL_LINKS, FAQS } from '../../data/home';
import { Button } from '../ui';

export function FaqSection({ compactHeader = false }: { compactHeader?: boolean }) {
  const [openId, setOpenId] = useState<string>(FAQS[0].id);

  return (
    <section className="space-y-10" id="faq">
      {!compactHeader && (
        <div className="max-w-3xl space-y-2">
          <span className="font-mono-label text-[var(--accent-primary)]">
            Public Speaking Guide &amp; FAQ
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
            Learn &amp; practice public speaking{' '}
            <span className="font-serif-accent font-normal text-[var(--accent-primary)]">
              globally.
            </span>
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-secondary)]">
            Everything you need to start conquering stage fear, building fluency, and speaking confidently on any global stage.
          </p>
        </div>
      )}

      <div className="border-y border-[var(--border-hairline)] divide-y divide-[var(--border-hairline)]">
        {FAQS.map((faq, idx) => {
          const isOpen = openId === faq.id;
          return (
            <div key={faq.id} className="bg-[var(--bg-elevated)]">
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenId(isOpen ? '' : faq.id)}
                className="w-full px-5 sm:px-6 py-5 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-[var(--bg-surface)] transition-colors"
              >
                <div className="flex items-start gap-4">
                  <span
                    className="text-xs text-[var(--text-muted)] pt-1 shrink-0"
                    style={{ fontFamily: 'var(--font-mono)' }}
                  >
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <div className="space-y-1">
                    <span className="font-mono-label text-[var(--accent-primary)]">{faq.tag}</span>
                    <h3 className="text-sm sm:text-base font-semibold text-[var(--text-primary)]">
                      {faq.question}
                    </h3>
                  </div>
                </div>
                <ChevronDown
                  className={`w-4 h-4 text-[var(--text-muted)] shrink-0 transition-transform duration-200 ${
                    isOpen ? 'rotate-180 text-[var(--accent-primary)]' : ''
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
                    <p className="px-5 sm:px-6 pb-5 pt-2 pl-12 sm:pl-14 text-sm text-[var(--text-secondary)] leading-relaxed border-t border-[var(--border-hairline)]">
                      {faq.answer}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>

      {/* Connect Banner */}
      <div className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
        <div>
          <h3 className="text-lg font-bold tracking-tight text-[var(--text-primary)]">
            Connect With InteractUp
          </h3>
          <p className="text-xs sm:text-sm text-[var(--text-secondary)] mt-1">
            Official community updates, live project announcements &amp; campus highlights.
          </p>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <Button variant="outline" size="sm" href={EXTERNAL_LINKS.linkedin} target="_blank" rel="noopener noreferrer">
            <LinkedInIcon className="w-4 h-4 text-[var(--accent-primary)]" /> LinkedIn
          </Button>
          <Button variant="outline" size="sm" href={EXTERNAL_LINKS.instagram} target="_blank" rel="noopener noreferrer">
            <InstagramIcon className="w-4 h-4 text-[var(--accent-rose)]" /> Instagram
          </Button>
          <Button variant="secondary" size="sm" href={EXTERNAL_LINKS.whatsappDirect} target="_blank" rel="noopener noreferrer">
            <MessageCircle className="w-4 h-4" /> {EXTERNAL_LINKS.whatsappPhoneDisplay}
          </Button>
        </div>
      </div>
    </section>
  );
}
