import { useMotionPreference } from './useMotionPreference';
import { Children, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import './ProjectDeck.css';

// The browser pins the rows, and releases the entire deck at its own bottom edge.
// Only the panels inside the rows move, so their transforms never affect scroll geometry.
export function ProjectDeck({ intro, children }: { intro: ReactNode; children: ReactNode }) {
  const [active, setActive] = useState(0);
  const nav = useRef<HTMLElement>(null);
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useMotionPreference();

  useLayoutEffect(() => {
    const deck = ref.current;
    const bar = nav.current;
    if (!deck || !bar) return;
    const rows = Array.from(deck.querySelectorAll<HTMLElement>('.project-row'));
    const last = rows[rows.length - 1];
    let pin = 0, height = 0, step = 0, frame = 0;
    let stacked = false;

    const draw = () => {
      frame = 0;
      const tops = rows.map(row => row.getBoundingClientRect().top);
      const barHeight = bar.offsetHeight;
      const release = stacked ? tops[tops.length - 1] - pin : deck.getBoundingClientRect().bottom - barHeight - 8;
      bar.style.setProperty('--release', Math.min(0, release) + 'px');
      const threshold = stacked ? pin + height * .55 : innerHeight * .47;
      const current = Math.max(0, tops.filter(top => top <= threshold).length - 1);
      setActive(current);
      if (reduced) return;
      const clamp = (n: number) => Math.max(0, Math.min(1, n));
      const depth = new Array<number>(rows.length).fill(0);
      if (stacked) {
        for (let i = rows.length - 2; i >= 0; i--) {
          const t = clamp(1 - (tops[i + 1] - pin) / height);
          depth[i] = depth[i + 1] + t * t * (3 - 2 * t);
        }
      }
      rows.forEach((row, i) => {
        const d = depth[i];
        const entry = stacked ? 0 : clamp((tops[i] - innerHeight * .76) / (innerHeight * .24));
        row.style.setProperty('--lift', (entry * 16 - Math.min(d, 4) * step) + 'px');
        row.style.setProperty('--scale', String(1 - Math.min(4, d) * .034 - entry * .035));
        row.style.setProperty('--light', String(1 - Math.min(4, d) * .105 - entry * .28));
      });
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };

    const measure = () => {
      // Check natural sizes first. Short windows and enlarged text get a flowing list.
      deck.removeAttribute('data-stack');
      height = Math.max(...rows.map(row => row.getBoundingClientRect().height));
      step = Math.min(12, Math.round(innerHeight * .013));
      // Leave room for the navigation, four exposed gold edges and a clear bottom margin.
      pin = bar.offsetHeight + 4 * step + 18;
      stacked = !reduced && height + pin + 24 <= innerHeight;
      if (stacked) {
        deck.style.setProperty('--pin', pin + 'px');
        deck.setAttribute('data-stack', '');
      }
      schedule();
    };

    const onFocus = (event: FocusEvent) => {
      // Keyboard navigation must also bring previously covered GitHub links forward.
      const el = event.target;
      if (!stacked || !(el instanceof HTMLElement) || !el.matches(':focus-visible')) return;
      const row = el.closest<HTMLElement>('.project-row');
      if (!row) return;
      const stride = row.getBoundingClientRect().height + parseFloat(getComputedStyle(deck).rowGap);
      window.scrollBy(0, deck.getBoundingClientRect().top + rows.indexOf(row) * stride - pin);
    };
    const observer = new ResizeObserver(measure);
    observer.observe(deck);
    observer.observe(last);
    observer.observe(bar);
    window.addEventListener('resize', measure);
    window.addEventListener('scroll', schedule, { passive: true });
    deck.addEventListener('focusin', onFocus);
    measure();
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', measure);
      window.removeEventListener('scroll', schedule);
      deck.removeEventListener('focusin', onFocus);
      cancelAnimationFrame(frame);
      deck.removeAttribute('data-stack');
      rows.forEach(row => row.removeAttribute('style'));
    };
  }, [reduced]);

  const move = (direction: number) => {
    const deck = ref.current;
    if (!deck) return;
    const rows = deck.querySelectorAll<HTMLElement>('.project-row');
    const index = active + direction;
    if (!rows[index]) return;
    const stacked = deck.hasAttribute('data-stack');
    const css = getComputedStyle(deck);
    const target = stacked
      ? deck.getBoundingClientRect().top + index * (rows[0].getBoundingClientRect().height + parseFloat(css.rowGap)) - parseFloat(css.getPropertyValue('--pin'))
      : rows[index].getBoundingClientRect().top - (nav.current?.offsetHeight ?? 0) - 12;
    window.scrollBy({ top: target, behavior: reduced ? 'instant' : 'smooth' });
  };

  const total = Children.count(children);
  const format = (number: number) => String(number).padStart(2, '0');
  return (
    <>
      <nav className="work-nav" ref={nav} aria-label="Featured projects">
        <span><span className="work-section-number">02 / </span>FEATURED WORK</span>
        <div className="work-progress" aria-hidden="true">
          {Array.from({ length: total }, (_, i) => (
            <span key={i} className={i === active ? 'current' : i < active ? 'filled' : ''} />
          ))}
        </div>
        <div className="work-count" aria-live="polite" aria-atomic="true">
          <span className="sr-only">Project </span><strong>{format(active + 1)}</strong> / {format(total)}
        </div>
        <div className="work-controls">
          {[-1, 1].map(direction => (
            <button
              key={direction}
              type="button"
              aria-label={direction < 0 ? 'Previous project' : 'Next project'}
              disabled={active + direction < 0 || active + direction >= total}
              onClick={() => move(direction)}
            >
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="1.5" transform={direction < 0 ? 'rotate(180)' : undefined}>
                <path d="M3 12h17m-7-7 7 7-7 7" />
              </svg>
            </button>
          ))}
        </div>
      </nav>
      {intro}
      <div className="project-deck" ref={ref}>{children}</div>
    </>
  );
}

