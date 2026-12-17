import styles from './Stat.module.css';

export function Stat({ value, label }) {
  return (
    <div>
      <div className={styles.value}>{value}</div>
      <div className={styles.label}>{label}</div>
    </div>
  );
}
