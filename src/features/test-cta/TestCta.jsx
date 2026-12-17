import { Button } from '../../shared/Button/Button';
import styles from './TestCta.module.css';

export function TestCta() {
  return (
    <section className={styles.section}>
      <h2 className={styles.title}>
        <span className={styles.desktop}>Не знаєте, якого кота обрати?</span>
        <span className={styles.mobile}>Не знаєте, кого обрати?</span>
      </h2>
      <p className={styles.text}>Пройдіть тест за 2 хвилини</p>
      <div className={styles.action}>
        <Button>
          <span className={styles.desktop}>Пройти тест</span>
          <span className={styles.mobile}>Почати тест</span>
        </Button>
      </div>
    </section>
  );
}
