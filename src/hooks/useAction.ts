import {useRef, useState} from 'react';
import type {LocaleKey} from '@/locales';
import {errorMessage} from '@/utils/errors';

type ActionResult<T> =
    { status: 'success'; data: T } | { status: 'busy' } | { status: 'error'; error: string };

// A ref also guards two taps before React commits the disabled state.
export function useAction<Input, Result>(
    action: (input: Input) => Promise<Result>,
    fallback: LocaleKey = 'common.unknownError',
) {
    const busy = useRef(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    async function run(input: Input): Promise<ActionResult<Result>> {
        if (busy.current) return {status: 'busy'};
        busy.current = true;
        setLoading(true);
        setError('');
        try {
            return {status: 'success', data: await action(input)};
        } catch (reason) {
            const message = errorMessage(reason, fallback);
            setError(message);
            return {status: 'error', error: message};
        } finally {
            busy.current = false;
            setLoading(false);
        }
    }

    return {run, loading, error, clearError: () => setError('')};
}
