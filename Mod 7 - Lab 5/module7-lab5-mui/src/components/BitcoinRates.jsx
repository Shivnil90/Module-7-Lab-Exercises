
import { useEffect, useState } from 'react';

import {
  Box,
  Typography,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Paper,
  CircularProgress,
  Alert,
  Button,
} from '@mui/material';

import { useMood } from '../context/MoodContext';
import Emoji from './Emoji';

function BitcoinRates() {
  const [currency, setCurrency] = useState('USD');
  const [price, setPrice] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const { currentMood, changeMood } = useMood();

  useEffect(() => {
    const controller = new AbortController();

    async function fetchBitcoinPrice() {
      setLoading(true);
      setError('');
      setPrice(null);

      try {
        const url =
          `https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=${currency.toLowerCase()}`;

        const response = await fetch(url, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error('Unable to retrieve Bitcoin price.');
        }

        const data = await response.json();

        const currencyCode = currency.toLowerCase();

        if (
          !data.bitcoin ||
          data.bitcoin[currencyCode] == null
        ) {
          throw new Error('Bitcoin price is unavailable.');
        }

        setPrice(data.bitcoin[currencyCode]);
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(
            err.message || 'Failed to fetch Bitcoin price.'
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchBitcoinPrice();

    return () => {
      controller.abort();
    };
  }, [currency]);

  const currencies = [
    'USD',
    'AUD',
    'NZD',
    'GBP',
    'EUR',
    'SGD',
  ];

  return (
    <Box>
      <Box className="page-heading">
        <Typography variant="h4">
          Bitcoin Exchange Rates
        </Typography>

        <Typography variant="body2" color="text.secondary">
          Monitor the latest Bitcoin prices in different currencies.
        </Typography>
      </Box>

      <Paper
        className="bitcoin-panel"
        elevation={3}
      >
        <Typography variant="h6" gutterBottom>
          Current Mood
        </Typography>

        <Box className="mood-section">
          <Emoji />

          <Typography className="mood-label">
            Current Mood: {currentMood.name}
          </Typography>

          <Button
            variant="outlined"
            onClick={changeMood}
            sx={{ mt: 2 }}
          >
            Change Mood
          </Button>
        </Box>

        <FormControl
          fullWidth
          className="currency-selector"
        >
          <InputLabel id="currency-label">
            Select Currency
          </InputLabel>

          <Select
            labelId="currency-label"
            id="currency"
            value={currency}
            label="Select Currency"
            onChange={(event) =>
              setCurrency(event.target.value)
            }
          >
            {currencies.map((item) => (
              <MenuItem key={item} value={item}>
                {item}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        <Typography
          variant="subtitle1"
          className="bitcoin-label"
          gutterBottom
        >
          Bitcoin Price in {currency}
        </Typography>

        {loading && (
          <Box textAlign="center" sx={{ my: 3 }}>
            <CircularProgress />

            <Typography sx={{ mt: 1 }}>
              Loading Bitcoin price...
            </Typography>
          </Box>
        )}

        {error && (
          <Alert severity="error" sx={{ mt: 2 }}>
            {error}
          </Alert>
        )}

        {!loading && !error && price !== null && (
          <Typography
            variant="h4"
            className="bitcoin-price"
            sx={{ mt: 2 }}
          >
            {new Intl.NumberFormat('en-US', {
              style: 'currency',
              currency,
              maximumFractionDigits: 2,
            }).format(price)}
          </Typography>
        )}
      </Paper>
    </Box>
  );
}

export default BitcoinRates;
