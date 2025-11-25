import './App.css';
import {
  BrowserRouter as Router,
  Routes,
  Route,
} from 'react-router-dom';
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';

import MainPage from './pages/MainPage/MainPage';

import AdministrationPage from './pages/AdministrationPage/AdministrationPage';
import CreditsPage from './pages/CreditsPage/CreditsPage';
import CalculatorPage from './pages/CalculatorPage/CalculatorPage';
import AccountPage from './pages/AccountPage/AccountPage';
import OrdersPage from './pages/OrdersPage/OrdersPage';

function App() {
  return (
    <Router>
      <div className='app_wrapper'>
        <Header />
        <Routes>
          <Route path='/' element={<MainPage />} />

          <Route path='/administration' element={<AdministrationPage />} />
          <Route path='/calculator' element={<CalculatorPage />} />
          <Route path='/credits' element={<CreditsPage />} />
          <Route path='/account' element={<AccountPage />} />
          <Route path='/orders' element={<OrdersPage />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
