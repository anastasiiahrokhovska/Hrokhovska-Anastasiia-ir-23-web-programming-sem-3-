import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import Home from './containers/Home/Home';
import Catalog from './containers/Catalog/Catalog';
import Item from './containers/Item/Item';
import { DoctorsProvider } from './context/DoctorsContext';

function App() {
  return (
    <BrowserRouter>
      <DoctorsProvider>
        <div className="app">
          <Header />
          <main className="app__content">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/catalog" element={<Catalog />} />
              <Route path="/catalog/:id" element={<Item />} />
              <Route path="/cart" element={<h1 className="container app__stub">Cart will be here soon</h1>} />
            </Routes>
          </main>
          <Footer />
        </div>
      </DoctorsProvider>
    </BrowserRouter>
  );
}

export default App;
