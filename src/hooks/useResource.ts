import {useFocusEffect} from 'expo-router';
import {useCallback, useRef, useState} from 'react';
import {errorMessage} from '@/utils/errors';

type Result<T> = { loader: () => Promise<T>; data?: T; error?: string; pending: boolean };

export function useResource<T>(loader: () => Promise<T>) {
    const [result, setResult] = useState<Result<T>>();
    const request = useRef(0);
    const load = useCallback(
        async (showPending: boolean) => {
            const id = ++request.current;
            // Focus reloads happen silently so returning to a screen never flashes a refresh indicator.
            if (showPending)
                setResult((previous) =>
                    previous?.loader === loader
                        ? {...previous, pending: true}
                        : {loader, pending: true},
                );
            try {
                const data = await loader();
                if (request.current === id) setResult({loader, data, pending: false});
            } catch (reason) {
                if (request.current !== id) return;
                setResult((previous) => ({
                    loader,
                    pending: false,
                    data: previous?.loader === loader ? previous.data : undefined,
                    error: errorMessage(reason, 'common.dataLoadError'),
                }));
            }
        },
        [loader],
    );
    const retry = useCallback(() => load(true), [load]);
    useFocusEffect(
        useCallback(() => {
            void load(false);
        }, [load]),
    );
    const current = result?.loader === loader ? result : undefined;
    const data = current?.data;
    return {
        data,
        error: data === undefined ? current?.error : undefined,
        loading: data === undefined && (current?.pending ?? true),
        refreshing: data !== undefined && !!current?.pending,
        refreshFailure:
            data !== undefined && current?.error ? {message: current.error, retry} : undefined,
        retry,
    };
}
