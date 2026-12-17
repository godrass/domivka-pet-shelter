import styles from './Input.module.css';

export function Input({ label, ...props }) {
  return (
    <label className={styles.field}>
      <span>{label}</span>
      <input className={styles.input} {...props} />
    </label>
  );
}
