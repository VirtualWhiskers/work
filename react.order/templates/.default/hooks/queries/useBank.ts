import { createQuery } from 'react-query-kit';

import { DadataServices, SuggestionBank } from '../../services/DadataServices';

export const useBank = createQuery<SuggestionBank>({
    primaryKey: 'bik',
    // @ts-ignore
    queryFn: async ({ queryKey: [primaryKey, variables] }) => {
        try {
            const response = await DadataServices.getBank(variables.bik);
            return response?.data as SuggestionBank;
        } catch (e) {
            return null;
        }
    },
    refetchOnWindowFocus: false,
    staleTime: 60 * 1000 * 10,
});
