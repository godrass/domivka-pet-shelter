import styles from './Footer.module.css';

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div>
        <h2 className={styles.title}>Де нас знайти</h2>
        <address className={styles.contacts}>
          <p className={styles.line}>
            <span className={styles.desktop}>Email: </span>
            <a href="mailto:hello@domivka.ua">hello@domivka.ua</a>
            <span className={styles.mobile}> · </span>
          </p>
          <p className={styles.line}>
            <span className={styles.desktop}>Telegram: </span>
            <a href="https://t.me/domivka_cats">@domivka_cats</a>
          </p>
          <p>м. Київ, вул. Хрещатик, 22</p>
        </address>
      </div>
      <div className={styles.legal}>
        <a href="#">Політика конфіденційності</a>
        <p>
          © 2026 Домівка.
          <span className={styles.desktop}> Усі права захищено.</span>
        </p>
      </div>
    </footer>
  );
}
