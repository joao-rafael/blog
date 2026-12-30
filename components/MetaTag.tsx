import styles from '../styles/MetaTag.module.scss';

type MetaTagProps = {
  children: React.ReactNode;
  onImage?: boolean;
  className?: string;
};

export default function MetaTag({ children, onImage = false, className = '' }: MetaTagProps) {
  return (
    <span className={`${styles.tag} ${onImage ? styles.onImage : ''} ${className}`}>
      {children}
    </span>
  );
}
