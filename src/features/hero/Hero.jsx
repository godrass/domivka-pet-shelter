import { Button } from '../../shared/Button/Button';
import { Stat } from '../../shared/Stat/Stat';
import styles from './Hero.module.css';

export function Hero() {
  return (
    <main className={styles.hero}>
      <div className={styles.intro}>
        <h1 className={styles.title}>Знайдемо кота, який чекає саме на вас</h1>
        <p className={styles.lead}>
          Ми — міст між людьми та притулками. Підбираємо друга за характером
          <span className={styles.extra}> і супроводжуємо до першого дня вдома</span>.
        </p>
        <div className={styles.buttons}>
          <Button>Пройти тест</Button>
          <Button variant="secondary">Дивитися каталог</Button>
        </div>
      </div>
      <img className={styles.image} src="/cat.jpg" alt="Смугастий кіт із бурштиновими очима" />
      <div className={styles.stats}>
        <Stat value="320+" label="котів знайшли дім" />
        <Stat value="12" label="притулків" />
        <Stat value="24/7" label="підтримка" />
      </div>
    </main>
  );
}
