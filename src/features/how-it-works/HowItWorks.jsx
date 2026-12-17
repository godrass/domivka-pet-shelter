import { StepCard } from '../../shared/StepCard/StepCard';
import styles from './HowItWorks.module.css';

const steps = [
  { title: 'Пройдіть тест', text: 'П’ять запитань про ваше життя' },
  { title: 'Оберіть кота', text: 'Тварини з перевірених притулків' },
  { title: 'Заберіть додому', text: 'Знайомство, документи, поради' },
];

export function HowItWorks() {
  return (
    <section className={styles.section}>
      <h2 className={styles.title}>Як це працює</h2>
      <p className={styles.subtitle}>Три кроки до нового друга</p>
      <ol className={styles.list}>
        {steps.map((step, i) => (
          <StepCard key={step.title} number={i + 1} title={step.title}>
            {step.text}
          </StepCard>
        ))}
      </ol>
    </section>
  );
}
