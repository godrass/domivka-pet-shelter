import { Button } from '../../shared/Button/Button';
import { CatCard } from '../../shared/CatCard/CatCard';
import styles from './PopularCats.module.css';

const cats = [
  { name: 'Дейєнеріс', tag: 'Спокійна', info: '2 роки · притулок «ASOIAF»', image: '/cats/daenerys.jpg' },
  { name: 'Рудий', tag: 'Активний', info: '1 рік · притулок «Барбос»', image: '/cats/rudyi.jpg' },
  { name: 'Сноу', tag: 'Кошеня', info: '4 місяці · притулок «Лапки»', image: '/cats/snow.jpg' },
];

export function PopularCats() {
  return (
    <section className={styles.section}>
      <h2 className={styles.title}>Популярні коти</h2>
      <p className={styles.subtitle}>Ті, хто шукає дім найдовше</p>
      <div className={styles.list}>
        {cats.map((cat) => (
          <CatCard key={cat.name} {...cat}>
            <Button size="sm">Хочу познайомитись</Button>
          </CatCard>
        ))}
      </div>
      <div className={styles.more}>
        <Button variant="secondary">Хочу познайомитись</Button>
      </div>
    </section>
  );
}
