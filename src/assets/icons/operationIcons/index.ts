import Chevron from './Chevron';
import Contact from './Contact';
import Family from './Family';
import Faq from './Faq';
import Fast from './Fast';
import Pay from './Pay';
import Qr from './Qr';
import Request from './Request';
import Send from './Send';
import Topup from './Topup';
import Western from './Western';

export const operationIcons = {
    western: Western,
    fast: Fast,
    family: Family,
    qr: Qr,
    topup: Topup,
    send: Send,
    request: Request,
    pay: Pay,
    faq: Faq,
    contact: Contact,
    chevron: Chevron,
} as const;
