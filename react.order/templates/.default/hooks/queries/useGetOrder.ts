import { createQuery } from 'react-query-kit';
import axios from 'axios';
import { IOrderSale } from '../../types/OrderSale';
import OrderStore from '../../domain/orderStore';

export const useGetOrder = (store?: OrderStore) =>
    createQuery<IOrderSale>({
        primaryKey: 'sale-order',
        // @ts-ignore
        queryFn: async ({ queryKey: [primaryKey, variables] }) => {
            const response = await axios.get<IOrderSale>(`/api/saleorder/${variables.dealerId}/${variables.fias}`);
            if (response?.data) {
                store?.load(response?.data);
            }
            return response?.data;
        },
        refetchOnWindowFocus: false,
        staleTime: 60 * 1000 * 10,
    });
