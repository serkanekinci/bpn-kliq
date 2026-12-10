import {useCallback, useState} from 'react';
import {useFocusEffect} from 'expo-router';

export function useResource<T>(loader: () => Promise<T>) {
    const [data, setData] = useState<T>();
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);
    const [revision, setRevision] = useState(0);
    const retry = useCallback(() => setRevision((value) => value + 1), []);
    useFocusEffect(
        useCallback(() => {
            let active = true;
            void revision;
            setLoading(true);
            setError(null);
            loader()
                .then((value) => {
                    if (active) setData(value);
                })
                .catch((reason) => {
                    if (active) setError(reason instanceof Error ? reason.message : 'Veriler yüklenemedi.');
                })
                .finally(() => {
                    if (active) setLoading(false);
                });
            return () => {
                active = false;
            };
        }, [loader, revision]),
    );
    return {data, error, loading, retry};
}
