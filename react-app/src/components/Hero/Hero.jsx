import heroImage from '../../assets/hero.svg';
import './Hero.css';

function Hero() {
  return (
    <section className="hero">
      <div className="container hero__inner">
        <img className="hero__image" src={heroImage} alt="Online consultation with a doctor" />
        <div className="hero__content">
          <h1 className="hero__title">Virtual healthcare for you</h1>
          <p className="hero__text">
            Trafalgar is an online store of medical consultations. Choose a doctor by specialty,
            experience and price, add a consultation to the cart and get help without leaving home.
          </p>
        </div>
      </div>
    </section>
  );
}

export default Hero;
