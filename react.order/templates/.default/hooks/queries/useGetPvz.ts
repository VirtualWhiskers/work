import { createQuery } from 'react-query-kit';
import axios from 'axios';
import { IGetPvz } from '../../types/GetPvz';

export const useGetPvz = createQuery<IGetPvz[]>({
    primaryKey: 'get-pvz',
    queryFn: async ({ queryKey: [primaryKey, variables] }) => {
        try {
            const response = await axios.get(
                `/api/loglab/delivery/cdek-get-pvz/${variables.cityFias}`,
                { params: { weight_in_kg: variables.weight_in_kg } }
            );
            return response?.data || [];
        } catch (e) {
            return [];
        }
    },
    refetchOnWindowFocus: false,
    staleTime: 60 * 1000 * 10,
});
