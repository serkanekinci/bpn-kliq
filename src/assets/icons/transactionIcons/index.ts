import Card from './Card';
import Garanti from './Garanti';
import Incoming from './Incoming';
import Outgoing from './Outgoing';

export const transactionIcons = {
    incoming: Incoming,
    card: Card,
    outgoing: Outgoing,
    garanti: Garanti,
} as const;
