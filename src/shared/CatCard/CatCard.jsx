import styles from './CatCard.module.css';

export function CatCard({ image, tag, name, info, children }) {
  return (
    <article className={styles.card}>
      <img className={styles.image} src={image} alt={name} />
      <div className={styles.body}>
        <span className={styles.tag}>{tag}</span>
        <h3 className={styles.name}>{name}</h3>
        <p className={styles.info}>{info}</p>
        {children}
      </div>
    </article>
  );
}
