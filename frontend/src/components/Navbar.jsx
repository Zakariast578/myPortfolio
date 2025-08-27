import React from 'react'
import { Menu, X, Moon, SunMedium, Download } from 'lucide-react'
import logoUrl from '@/assets/logo.png'
import cvUrl from '@/assets/cv.pdf'
import { Button } from '@/components/ui/button'
import { NavLink } from 'react-router-dom'

const links = [
  { id: 'home', label: 'Home' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
]

function ThemeToggle() {
  const [theme, setTheme] = React.useState(() => {
    if (typeof localStorage !== 'undefined') {
      const stored = localStorage.getItem('theme');
      if (stored === 'dark' || stored === 'light') return stored;
    }
    return 'dark'; // default to dark
  })

  React.useEffect(() => {
    const root = document.documentElement
    const isDark = theme === 'dark'
    root.classList.toggle('dark', isDark)
    try {
      localStorage.setItem('theme', theme)
    } catch {
      // ignore
    }
  }, [theme])

  return (
    <Button
      variant="ghost"
      size="icon"
      aria-label="Toggle theme"
      onClick={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
      className="rounded-full"
    >
      {theme === 'dark' ? <SunMedium className="size-5" /> : <Moon className="size-5" />}
    </Button>
  )
}

const Navbar = () => {
  const [open, setOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);
  const [active, setActive] = React.useState('home');

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Observe sections to set active link
  React.useEffect(() => {
    const sectionIds = links.map(l => l.id);
    const sections = sectionIds
      .map(id => document.getElementById(id))
      .filter(Boolean);
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { rootMargin: '-40% 0px -55% 0px', threshold: [0, 0.25, 0.5, 0.75, 1] }
    );
    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleSmoothScroll = (id) => (e) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setOpen(false);
  };

  return (
    <header
      className={
        "sticky top-0 z-50 w-full transition-all" +
        (scrolled
          ? " supports-[backdrop-filter]:bg-background/60 supports-[backdrop-filter]:backdrop-blur border-b border-border"
          : " bg-transparent")
      }
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:h-18 sm:px-6">
        {/* Brand */}
        <div className="flex items-center gap-3">
          <NavLink to="/" className="flex items-center gap-2" aria-label="Go home">
            <img src={logoUrl} alt="Logo" className="h-8 w-8 rounded-md object-contain" />
            <span className="hidden text-base font-semibold sm:inline">ZakariaSaid.dev</span>
          </NavLink>
        </div>

        {/* Desktop nav */}
        <ul className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                onClick={handleSmoothScroll(l.id)}
                aria-current={active === l.id ? 'page' : undefined}
                className={[
                  'relative rounded-md px-3 py-2 text-sm transition-colors',
                  'hover:bg-accent hover:text-accent-foreground',
                  active === l.id
                    ? 'text-primary font-semibold underline underline-offset-8 decoration-2'
                    : 'text-foreground/80',
                ].join(' ')}
              >
                {l.label}
              </a>
            </li>
          ))}
          </ul>

          {/* Right actions */}
          <div className="hidden items-center gap-2 md:flex">
            <a href={cvUrl} download className="hidden sm:block">
              <Button size="sm" className="gap-2">
                <Download className="size-4" />
                CV
              </Button>
            </a>
            <ThemeToggle />
          </div>

          {/* Mobile actions */}
          <div className="flex items-center gap-2 md:hidden">
            <a href={cvUrl} download aria-label="Download CV" className="sm:hidden">
              <Button size="icon" variant="outline" className="rounded-full">
                <Download className="size-4" />
              </Button>
            </a>
            <Button
              variant="ghost"
              size="icon"
              aria-label="Toggle menu"
              onClick={() => setOpen((o) => !o)}
              className="rounded-full"
            >
              {open ? <X className="size-6" /> : <Menu className="size-6" />}
            </Button>
          </div>
              </nav>

              {/* Mobile menu */}
              <div
          className={
            "md:hidden overflow-hidden border-b border-border transition-[grid-template-rows] duration-300 " +
            (open ? "grid [grid-template-rows:1fr]" : "grid [grid-template-rows:0fr]")
          }
              >
          <div className="min-h-0">
            <ul className="mx-auto flex max-w-6xl flex-col gap-1 p-4">
              {links.map((l) => (
                <li key={l.id}>
                  <a
                    href={`#${l.id}`}
                    onClick={handleSmoothScroll(l.id)}
                    aria-current={active === l.id ? 'page' : undefined}
                    className={[
                      'block rounded-md px-3 py-2 text-base',
                      'hover:bg-accent hover:text-accent-foreground',
                      active === l.id
                        ? 'text-primary font-semibold underline underline-offset-8 decoration-2'
                        : 'text-foreground/80',
                    ].join(' ')}
                  >
                    {l.label}
                  </a>
                </li>
              ))}
              <li className="mt-1 flex items-center justify-between gap-2">
                <a href={cvUrl} download className="flex-1">
            <Button className="w-full">Download CV</Button>
                </a>
                <ThemeToggle />
              </li>
            </ul>
          </div>
              </div>
            </header>
          );
        };

        export default Navbar;
