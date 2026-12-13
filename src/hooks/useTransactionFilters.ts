import {useMemo, useState} from 'react';
import type {Transaction} from '@/types/transactions';
import {type Filters, filterTransactions, invalidRange} from '@/utils/transactionFilters';

const empty: Filters = {start: '', end: ''};

export function useTransactionFilters(data?: Transaction[]) {
    const [draft, setDraft] = useState(empty);
    const [applied, setApplied] = useState(empty);
    const [attempted, setAttempted] = useState(false);
    const changed =
        draft.filter !== applied.filter || draft.start !== applied.start || draft.end !== applied.end;
    const visible = useMemo(() => filterTransactions(data ?? [], applied), [data, applied]);

    function update(patch: Partial<Filters>) {
        setDraft((current) => ({...current, ...patch}));
        setAttempted(false);
    }

    function apply() {
        if (invalidRange(draft)) {
            setAttempted(true);
            return;
        }
        setApplied(draft);
    }

    return {draft, visible, changed, update, apply, dateError: attempted && invalidRange(draft)};
}
