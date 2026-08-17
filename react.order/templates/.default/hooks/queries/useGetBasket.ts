import { createQuery } from 'react-query-kit';
import axios from 'axios';
import { IBasketData } from '../../types/Basket';
import BasketStore from '../../domain/basketStore';

export const useGetBasket = (model?: BasketStore) =>
    createQuery<IBasketData>({
        primaryKey: 'basket',
        // @ts-ignore
        queryFn: async ({ queryKey: [primaryKey, variables] }) => {
            const response = await axios.get<IBasketData>(`/api/basket/${variables.dealerId}/${variables.fias}`);
            if (response?.data) {
                model?.load(response?.data);
            }
            return response?.data;
        },
        refetchOnWindowFocus: false,
        staleTime: 60 * 1000 * 10,
    });
