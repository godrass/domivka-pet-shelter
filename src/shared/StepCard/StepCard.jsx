import styles from './StepCard.module.css';

export function StepCard({ number, title, children }) {
  return (
    <li className={styles.card}>
      <span className={styles.badge}>{number}</span>
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.text}>{children}</p>
    </li>
  );
}
