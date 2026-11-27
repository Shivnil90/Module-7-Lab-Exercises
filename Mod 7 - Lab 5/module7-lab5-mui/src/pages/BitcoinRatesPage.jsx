
import { Container } from '@mui/material';
import BitcoinRates from '../components/BitcoinRates';

function BitcoinRatesPage() {
  return (
    <Container maxWidth="md" sx={{ mt: 5, mb: 5 }}>
      <BitcoinRates />
    </Container>
  );
}

export default BitcoinRatesPage;
