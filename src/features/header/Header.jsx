import { useState } from 'react';
import { Button } from '../../shared/Button/Button';
import { Logo } from '../../shared/Logo/Logo';
import styles from './Header.module.css';

const links = ['Головна', 'Каталог', 'Підбір за тестом', 'Про нас'];

export function Header() {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(false);

  function toggleTheme() {
    document.documentElement.dataset.theme = dark ? 'light' : 'dark';
    setDark(!dark);
  }

  return (
    <header className={styles.header}>
      <Logo />
      <nav className={`${styles.menu} ${open ? styles.open : ''}`}>
        <ul className={styles.links}>
          {links.map((link, i) => (
            <li key={link}>
              <a href="#" className={i === 0 ? styles.active : styles.link}>{link}</a>
            </li>
          ))}
        </ul>
        <Button variant="secondary" size="sm">Увійти</Button>
      </nav>
      <div className={styles.actions}>
        <Button variant="secondary" size="sm" onClick={toggleTheme}>
          {dark ? 'Світла' : 'Темна'}
        </Button>
        <button type="button" className={styles.burger} aria-label="Меню"
          aria-expanded={open} onClick={() => setOpen(!open)}>☰</button>
      </div>
    </header>
  );
}
