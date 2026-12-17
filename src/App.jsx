import { Header } from './features/header/Header';
import { Hero } from './features/hero/Hero';

export default function App() {
  return (
    <>
      <Header />
      <Hero />
      <HowItWorks />
      <PopularCats />
    </>
  );
}
import { HowItWorks } from './features/how-it-works/HowItWorks';
import { PopularCats } from './features/popular-cats/PopularCats';