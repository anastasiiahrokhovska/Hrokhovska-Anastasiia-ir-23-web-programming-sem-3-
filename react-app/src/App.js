import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import Home from './containers/Home/Home';

function App() {
  return (
    <div className="app">
      <Header />
      <main className="app__content">
        <Home />
      </main>
      <Footer />
    </div>
  );
}

export default App;
