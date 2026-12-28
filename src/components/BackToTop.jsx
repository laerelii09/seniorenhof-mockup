import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 520);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Nach oben scrollen"
      className="fixed bottom-6 right-6 z-40 inline-flex min-h-[48px] items-center gap-1.5 rounded-sm border border-[#1B7576] bg-white px-3.5 py-2 text-sm font-semibold text-[#1B7576] shadow-md transition-colors hover:bg-[#1B7576] hover:text-white"
    >
      <ArrowUp className="h-4 w-4" aria-hidden="true" />
      <span className="hidden sm:inline">Nach oben</span>
    </button>
  );
}
