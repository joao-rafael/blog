import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';

import styles from '../styles/Header.module.scss';
import ThemeToggle from './ThemeToggle';

const applyTheme = (isDark: boolean) => {
  document.documentElement.dataset.theme = isDark ? 'dark' : 'light';

  // Glass uses a cached WebGL frame. Re-measure it after the theme variables change.
  window.requestAnimationFrame(() => {
    document.querySelectorAll('[data-glass-host]').forEach((host) => {
      host.dispatchEvent(new Event('glass-measure'));
    });
  });
};

const Header = () => {
  const { pathname } = useRouter();
  const isArticle = pathname === '/[slug]';
  const [isDark, setIsDark] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    let storedTheme: string | null = null;
    try {
      storedTheme = window.localStorage.getItem('coding-bits-theme');
    } catch {
      // The theme still works when browser storage is unavailable.
    }
    const nextIsDark = storedTheme ? storedTheme === 'dark' : true;

    setIsDark(nextIsDark);
    applyTheme(nextIsDark);
  }, []);

  useEffect(() => {
    let scrolled = window.scrollY > 12;
    setIsScrolled(scrolled);

    const handleScroll = () => {
      const nextScrolled = window.scrollY > 12;
      if (nextScrolled !== scrolled) {
        scrolled = nextScrolled;
        setIsScrolled(nextScrolled);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleToggleTheme = () => {
    const nextIsDark = !isDark;
    applyTheme(nextIsDark);
    setIsDark(nextIsDark);
    try {
      window.localStorage.setItem('coding-bits-theme', nextIsDark ? 'dark' : 'light');
    } catch {
      // Keep the current theme for this visit.
    }
  };

  return (
    <header className={`${styles.header} ${isScrolled ? styles.scrolled : ''} ${isArticle ? styles.compact : ''}`}>
      <Link href="/" title="Coding Bits, a web blog by João Rafael" className={styles.brand}>
        <div>
          <span className={styles.eyebrow}>Personal notes on code and craft</span>
          <span className={styles.brandTitle}>Coding Bits</span>
        </div>
      </Link>

      <div className={styles.actions}>
        <nav className={styles.nav} aria-label="Primary">
          <Link href="/">Home</Link>
          <Link href="/#about">About</Link>
        </nav>
        <ThemeToggle isDark={isDark} onToggle={handleToggleTheme} />
      </div>
    </header>
  );
};

export default Header;
