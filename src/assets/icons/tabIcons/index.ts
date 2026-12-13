import Cards from './Cards';
import Grid from './Grid';
import GridActive from './GridActive';
import Wallet from './Wallet';
import WalletActive from './WalletActive';

export const tabIcons = {
    wallet: Wallet,
    walletActive: WalletActive,
    cards: Cards,
    grid: Grid,
    gridActive: GridActive,
} as const;
