import React from 'react';
import ReactDOM from 'react-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

import './style.sass';
import PlacingAnOrder from './PlacingAnOrder';
import StoreProvider from './providers/store';

document.addEventListener('DOMContentLoaded', () => {
    const queryClient = new QueryClient({
        defaultOptions: {
            queries: {
                staleTime: 5000,
                refetchOnWindowFocus: false,
            },
        },
    });
    return ReactDOM.render(
        <StoreProvider>
            <QueryClientProvider client={queryClient}>
                <PlacingAnOrder />
            </QueryClientProvider>
        </StoreProvider>,
        document.getElementById('basketStep2')
    );
});
