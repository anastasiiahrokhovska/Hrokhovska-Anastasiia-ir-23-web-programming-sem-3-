import { useState } from 'react';
import Hero from '../../components/Hero/Hero';
import Tile from '../../components/Tile/Tile';
import PrimaryButton from '../../components/PrimaryButton/PrimaryButton';
import './Home.css';

const tiles = [
  {
    icon: '+',
    title: 'Search doctor',
    text: 'Choose your doctor from dozens of specialists and trusted hospitals.',
  },
  {
    icon: '24',
    title: 'Emergency care',
    text: 'Get urgent online care for yourself and your family at any time.',
  },
  {
    icon: '%',
    title: 'Fair prices',
    text: 'The price of every consultation is known before you book it.',
  },
];

const moreTiles = [
  {
    icon: 'Rx',
    title: 'Online pharmacy',
    text: 'Order the prescribed medicines right after the consultation.',
  },
  {
    icon: 'i',
    title: 'Details info',
    text: 'Every doctor has a page with specialty, experience and description.',
  },
  {
    icon: '#',
    title: 'Tracking',
    text: 'Keep the history of your consultations and health data in one place.',
  },
];

function Home() {
  const [isExpanded, setIsExpanded] = useState(false);
  const visibleTiles = isExpanded ? [...tiles, ...moreTiles] : tiles;

  return (
    <>
      <Hero />
      <section className="home container">
        <ul className="home__tiles">
          {visibleTiles.map((tile) => (
            <Tile key={tile.title} {...tile} />
          ))}
        </ul>
        <PrimaryButton onClick={() => setIsExpanded(!isExpanded)}>
          {isExpanded ? 'View less' : 'View more'}
        </PrimaryButton>
      </section>
    </>
  );
}

export default Home;
