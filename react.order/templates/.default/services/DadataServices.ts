import axios from 'axios';

export interface IDadataResponse {
    value: string;
    data: {
        fias_id: string;
        postal_code: string;
        region_fias_id: string;
        city_fias_id?: string;
        settlement_fias_id?: string;
        city: string;
        region_with_type: string;
    };
    unrestricted_value: string;
}

export interface SuggestionBank {
    value: string;
    unrestricted_value: string;
}

export interface IFiasLocations {
    regionFias?: string;
    areaFias?: string;
    cityFias?: string;
    settlementFias?: string;
    streetFias?: string;
}

export interface IDadataBankResponse {
    suggestions: SuggestionBank[];
}

export class DadataServices {
    private static options = {
        mode: 'cors',
        headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
        },
    };

    private static filterResponse = (response: IDadataResponse[]) =>
        response.filter(
            item =>
                Boolean(item?.data?.fias_id) &&
                Boolean(item?.data?.postal_code)
        );

    private static async _request<T = IDadataResponse[]>(
        query: unknown,
        endpoint: string
    ): Promise<T> {
        try {
            const { data } = await axios.post<{
                suggestions: T;
            }>(endpoint, query, this.options);

            return data.suggestions;
        } catch (e) {
            console.error(`Dadata request failed: ${endpoint}`, e);
            return [] as unknown as T;
        }
    }

    /**
     * Поиск улицы по ФИАС города
     */
    public static async getStreet(
        street: string,
        fias: string
    ): Promise<IDadataResponse[]> {
        const query = {
            count: 10,
            query: street,
            locations: [{ city_fias_id: fias }],
            from_bound: { value: 'street' },
            to_bound: { value: 'street' },
            restrict_value: true,
        };

        return this._request(query, '/api/dadata/suggest/address');
    }

    /**
     * Поиск дома по ФИАС улицы
     */
    private static buildFiasLocations(fias: string, extra?: IFiasLocations): Record<string, string>[] {
        if (fias) {
            return [{ street_fias_id: fias }];
        }
        if (extra?.settlementFias) {
            return [{ street_fias_id: '', settlement_fias_id: extra.settlementFias }];
        }
        if (extra?.cityFias) {
            return [{ street_fias_id: '', city_fias_id: extra.cityFias }];
        }
        if (extra?.regionFias) {
            return [{ street_fias_id: '', region_fias_id: extra.regionFias }];
        }
        return [{ street_fias_id: '' }];
    }

    public static async getHome(
        house: string,
        fias: string,
        extraFias?: IFiasLocations
    ): Promise<IDadataResponse[]> {
        const query = {
            count: 10,
            query: house,
            locations: this.buildFiasLocations(fias, extraFias),
            from_bound: { value: 'house' },
            restrict_value: true,
        };

        return this._request(query, '/api/dadata/suggest/address');
    }

    /**
     * Поиск населенного пункта
     */
    public static async getCity(
        cityName: string,
        fias?: string
    ): Promise<IDadataResponse[]> {
        const query = {
            count: 10,
            query: cityName,
            locations: fias ? [{ region_fias_id: fias }] : [],
            from_bound: { value: 'city' },
            to_bound: { value: 'settlement' },
            restrict_value: true,
        };

        const result = await this._request<IDadataResponse[]>(
            query,
            '/api/dadata/suggest/address'
        );
        return this.filterResponse(result);
    }

    /**
     * Поиск региона
     */
    public static async getRegion(
        regionName: string
    ): Promise<IDadataResponse[]> {
        const query = {
            count: 10,
            query: regionName,
            from_bound: { value: 'region' },
            to_bound: { value: 'region' },
        };

        return this._request(query, '/api/dadata/suggest/address');
    }

    /**
     * Определение города по IP
     */
    public static async getGeoCity(ip: string): Promise<IDadataResponse | null> {
        try {
            const { data } = await axios.get<{
                location: IDadataResponse;
            }>(`/api/dadata/iplocate/address?ip=${ip}`, this.options);

            return data.location || null;
        } catch (e) {
            console.error('GeoCity failed:', e);
            return null;
        }
    }

    /**
     * Поиск банка по БИК
     */
    public static async getBank(
        bik: string
    ): Promise<{ data: SuggestionBank }> {
        try {
            const { data } = await axios.post<IDadataBankResponse>(
                '/api/dadata/suggest/bank',
                { query: bik },
                this.options
            );

            return {
                data: data.suggestions?.[0] || {
                    value: '',
                    unrestricted_value: ''
                }
            };
        } catch (e) {
            console.error('Bank suggestion failed:', e);
            return {
                data: {
                    value: '',
                    unrestricted_value: ''
                }
            };
        }
    }

    /**
     * Поиск города по ФИАС ID
     * @deprecated Используйте getFiasById
     */
    public static async getCityFindById(
        fiasId: string,
        count: number = 10
    ): Promise<IDadataResponse[]> {
        console.warn('DadataServices.getCityFindById: метод устарел, используйте getFiasById');
        return this.getFiasById(fiasId, count);
    }

    /**
     * Поиск по ФИАС ID
     */
    public static async getFiasById(
        fiasId: string,
        count: number = 10
    ): Promise<IDadataResponse[]> {
        try {
            const { data } = await axios.post<{
                suggestions: IDadataResponse[];
            }>(
                '/api/dadata/findById/fias',
                { count, query: fiasId },
                this.options
            );

            return data.suggestions || [];
        } catch (e) {
            console.error('Fias search failed:', e);
            return [];
        }
    }

    /**
     * Поиск компании по ИНН
     */
    public static async getPartyByInn(
        inn: string
    ): Promise<IDadataResponse[]> {
        try {
            const { data } = await axios.post<{
                suggestions: IDadataResponse[];
            }>(
                '/api/dadata/findById/party',
                { query: inn, count: 1 },
                this.options
            );

            return data.suggestions || [];
        } catch (e) {
            console.error('Party search failed:', e);
            return [];
        }
    }
}