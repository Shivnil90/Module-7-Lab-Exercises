
import { MoodProvider } from './context/MoodContext';
import Emoji from './components/Emoji';
import BitcoinRates from './components/BitcoinRates';
import './App.css';

function App() {
  return (
    <MoodProvider>
      <div className="app">
        <h1>React Context API - Bitcoin Tracker</h1>

        <Emoji />

        <BitcoinRates />
      </div>
    </MoodProvider>
  );
}

export default App;
