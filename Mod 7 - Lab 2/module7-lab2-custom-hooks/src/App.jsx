
import BitcoinRates from './components/BitcoinRates';
import './App.css';

function App() {

    return (
        <div className="App">

            <header className="appHeader">
                <h1>Bitcoin Exchange Tracker</h1>
                <p>
                    Check the latest Bitcoin price in different currencies.
                </p>
            </header>

            <main>
                <BitcoinRates />
            </main>

            <footer>
                <p>Module 7 - React JS 2/2 | Lab 2</p>
            </footer>

        </div>
    );
}

export default App;
