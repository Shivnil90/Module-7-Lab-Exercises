
import { useState } from 'react';
import { useData } from '../hooks/useData';

const currencies = ['USD', 'AUD', 'NZD', 'GBP', 'EUR', 'SGD'];

function BitcoinRates() {

    const [currency, setCurrency] = useState('USD');

    // Dynamic API URL based on selected currency
    const url = `https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=${currency.toLowerCase()}`;

    // Use custom hook to fetch Bitcoin data
    const { data, loading, error } = useData(url);

    // Extract Bitcoin price
    const price = data?.bitcoin?.[currency.toLowerCase()];

    // Create currency dropdown options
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

                {loading && (
                    <p className="loading">
                        Loading Bitcoin price...
                    </p>
                )}

                {error && (
                    <p className="error">
                        {error}
                    </p>
                )}

                {price !== undefined && !loading && !error && (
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
