
import { useState, useEffect } from 'react';
import { useMood } from '../context/MoodContext';

const currencies = ['USD', 'AUD', 'NZD', 'GBP', 'EUR', 'SGD'];

function BitcoinRates() {
  const [currency, setCurrency] = useState('USD');
  const [price, setPrice] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const { currentMood } = useMood();

  useEffect(() => {
    const controller = new AbortController();

    async function fetchBitcoinPrice() {
      setLoading(true);
      setError('');
      setPrice(null);

      try {
        const url = `https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=${currency.toLowerCase()}`;

        const response = await fetch(url, {
          signal: controller.signal
        });

        if (!response.ok) {
          throw new Error(`API request failed: ${response.status}`);
        }

        const data = await response.json();

        setPrice(data.bitcoin[currency.toLowerCase()]);
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchBitcoinPrice();

    return () => controller.abort();
  }, [currency]);

  return (
    <div className="bitcoin-container">
      <h2>Bitcoin Exchange Rate</h2>

      <div className="mood-message">
        <span>{currentMood.emoji}</span>
        <p>Current Mood: {currentMood.name}</p>
      </div>

      <label htmlFor="currency">
        Choose Currency:
      </label>

      <select
        id="currency"
        value={currency}
        onChange={(event) => setCurrency(event.target.value)}
      >
        {currencies.map((curr) => (
          <option key={curr} value={curr}>
            {curr}
          </option>
        ))}
      </select>

      <div className="price-container">
        {loading && <p className="loading">Loading Bitcoin price...</p>}

        {error && <p className="error">Error: {error}</p>}

        {price !== null && !loading && !error && (
          <div className="price-result">
            <h3>Current Bitcoin Price</h3>

            <p>
              {new Intl.NumberFormat('en-US', {
                style: 'currency',
                currency: currency
              }).format(price)}
            </p>

            <span>1 BTC</span>
          </div>
        )}
      </div>
    </div>
  );
}

export default BitcoinRates;
