import { createQuery } from 'react-query-kit';
import axios from 'axios';
import DeliveryStore from '../../domain/deliveryStore';
import { ICalculation } from '../../types/Calculation';

export const useCalculate = (store?: DeliveryStore) =>
    createQuery<ICalculation>({
        primaryKey: 'sale-order-calculate',
        // @ts-ignore
        queryFn: async ({ signal, queryKey: [primaryKey, variables] }) => {
            const CancelToken = axios.CancelToken;
            const source = CancelToken.source();
            const request = async () => {
                const { dealerId, fias, basket, ...otherParams } = variables;
                const promise = axios.post<ICalculation>(`/api/saleorder/${dealerId}/${fias}/calculate`, otherParams, { cancelToken: source.token });

                signal?.addEventListener('abort', () => {
                    source.cancel('Query was cancelled by TanStack Query');
                });
                return promise;
            };
            const response = await request();
            if (response?.data) {
                store?.setCalculation(response?.data);
            }
            return response?.data;
        },
        refetchOnWindowFocus: false,
        staleTime: 60 * 1000 * 10,
    });
