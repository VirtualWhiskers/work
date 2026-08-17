import { DehydratedState } from '@tanstack/react-query';
import { createContext, useContext } from 'react';

import { RootStore } from '../domain/Store';

export type InitialData = { dehydratedState: DehydratedState };

let store: RootStore;

export const GlobalStoreContext = createContext<RootStore>({} as RootStore);

export const initializeStore = (initialData?: InitialData) => {
    const actualStore = store ?? new RootStore();

    // if (initialData) {
    //     actualStore.hydrate(initialData);
    // }

    if (typeof window === 'undefined') {
        return actualStore;
    }

    if (!store) {
        store = actualStore;
    }

    return actualStore;
};

export const useStore = () => {
    const context = useContext(GlobalStoreContext);

    if (!context) {
        throw new Error('undefined StoreProvider');
    }

    return context;
};
