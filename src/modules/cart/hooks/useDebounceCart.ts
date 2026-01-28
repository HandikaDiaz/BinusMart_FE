import { useRef, useCallback } from 'react';

type TimeoutId = ReturnType<typeof setTimeout>;

export default function useDebouncedCart() {
    const timersRef = useRef<Record<string, TimeoutId>>({});

    const debounce = useCallback((cartId: string, callback: () => Promise<void>, delay = 500) => {
        if (timersRef.current[cartId]) {
            clearTimeout(timersRef.current[cartId]);
        }

        return new Promise<void>((resolve, reject) => {
            timersRef.current[cartId] = setTimeout(async () => {
                try {
                    await callback();
                    resolve();
                } catch (error) {
                    reject(error);
                } finally {
                    delete timersRef.current[cartId];
                }
            }, delay);
        });
    }, []);

    const cancel = useCallback((cartId: string) => {
        if (timersRef.current[cartId]) {
            clearTimeout(timersRef.current[cartId]);
            delete timersRef.current[cartId];
        }
    }, []);

    const cancelAll = useCallback(() => {
        Object.values(timersRef.current).forEach(timerId => clearTimeout(timerId));
        timersRef.current = {};
    }, []);

    return { debounce, cancel, cancelAll };
};