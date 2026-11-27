
import { useState, useEffect } from 'react';

const currencies = ['USD', 'AUD', 'NZD', 'GBP', 'EUR', 'SGD'];

function BitcoinRates() {
    const [currency, setCurrency] = useState(currencies[0]);
    const [price, setPrice] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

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
                    throw new Error('Unable to fetch Bitcoin price.');
                }

                const data = await response.json();

                if (!data.bitcoin || data.bitcoin[currency.toLowerCase()] == null) {
                    throw new Error('Bitcoin price not available.');
                }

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

        // Cleanup function
        return () => {
            controller.abort();
        };

    }, [currency]);

    const options = currencies.map(curr => (
        <option value={curr} key={curr}>
            {curr}
        </option>
    ));

    return (
        <div className="BitcoinRates componentBox">
            <h2>Bitcoin Exchange Rate</h2>

            <label htmlFor="currency">
                Choose currency:

                <select
                    id="currency"
                    value={currency}
                    onChange={e => setCurrency(e.target.value)}
                >
                    {options}
                </select>
            </label>

            <div className="priceContainer">
                {loading && <p>Loading Bitcoin price...</p>}

                {error && <p className="error">{error}</p>}

                {price !== null && !loading && (
                    <div className="priceResult">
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
