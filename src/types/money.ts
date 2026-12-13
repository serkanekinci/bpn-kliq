export type Money = Readonly<{ amountInMinorUnits: number; currency: 'TRY' }>;

export function tryMoney(amountInMinorUnits: number): Money {
    if (!Number.isSafeInteger(amountInMinorUnits)) throw new RangeError('Invalid TRY minor units');
    return Object.freeze({amountInMinorUnits, currency: 'TRY'});
}
