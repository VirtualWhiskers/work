import React from 'react';

import {
    GlobalStoreContext,
    InitialData,
    initializeStore,
} from '../hooks/useStore';

export default function StoreProvider({
    children,
    initialState,
}: {
    children: React.ReactNode;
    initialState?: InitialData;
}) {
    const initializedStore = initializeStore(initialState);

    return (
        <GlobalStoreContext.Provider value={initializedStore}>
            {children}
        </GlobalStoreContext.Provider>
    );
}
