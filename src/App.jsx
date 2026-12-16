import { Button } from './shared/Button/Button';

export default function App() {
  return (
    <>
      <Button>Основна</Button>
      <Button variant="secondary" size="sm">Друга</Button>
      <Button disabled>Вимкнена</Button>
    </>
  );
}