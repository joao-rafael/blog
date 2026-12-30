import { Switch } from './liquid-glass/controls/Switch';
import styles from '../styles/Header.module.scss';

type ThemeToggleProps = {
  isDark: boolean;
  onToggle: () => void;
};

const Sun = () => (
  <svg data-theme-icon="sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
  </svg>
);

const Moon = () => (
  <svg data-theme-icon="moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20.8 14.1A8.8 8.8 0 0 1 9.9 3.2a8.9 8.9 0 1 0 10.9 10.9Z" />
  </svg>
);

const ThemeToggle = ({ isDark, onToggle }: ThemeToggleProps) => (
  <div className={styles.themeControl}>
    <Switch
      checked={isDark}
      onChange={onToggle}
      label="Dark mode"
      size="md"
      color="#48689e"
      theme={isDark ? 'dark' : 'light'}
      offIcon={<Sun />}
      onIcon={<Moon />}
    />
  </div>
);

export default ThemeToggle;
