import styles from './Button.module.css';

export function Button({ variant = 'primary', size = 'md', children, ...props }) {
  const className = [styles.button, styles[variant], styles[size]].join(' ');
  return (
    <button type="button" className={className} {...props}>
      {children}
    </button>
  );
}
