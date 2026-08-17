import React, { useState } from 'react';
// @ts-ignore
import DeliveryMap from './DeliveryMap';
import Htag from '../core/Htag';

import './style.sass';
import TabControl from '../Tabs/TabControl';
import useMatch from '../../hooks/useMatch';
import ItemList from './ItemList';
import ItemCard from './ItemCard';
import TabsPanels from '../Tabs/TabsPanels';
import ActiveItem from './ActiveItem';
import { useGetPvz } from '../../hooks/queries/useGetPvz';
import { observer } from 'mobx-react';
import { useStore } from '../../hooks/useStore';
import { IGetPvz, IIGetPvzNormalize } from '../../types/GetPvz';
import { CODE_CDEK } from '../../utils/constants';
import clsx from 'clsx';
import CustomSelect from '../core/CustomSelect';
import { DadataServices, IDadataResponse } from '../../services/DadataServices';
import { ISelectItems } from '../TypeCourier';
import { useQueryClient } from '@tanstack/react-query';
import DeliveryPvzStore from '../../domain/deliveryPvzStore';

function TypePvz() {
    const isMobile = useMatch('(max-width: 767px)');
    const [indexTab, setIndexTab] = useState('1');
    const { orderStore, deliveryStore, basketStore, dialerId, fiasRegion } = useStore();
    const pvzStore = deliveryStore.current as DeliveryPvzStore;

    const queryClient = useQueryClient();

    const stopUpdatePrice = () => {
        queryClient.cancelQueries({ queryKey: ['sale-order-calculate'] }).catch(e => console.log(e));
    };

    const point = pvzStore.pointActiveMap;

    const createOptionsCity = (values: IDadataResponse[]) => {
        if (!Array.isArray(values)) return [];
        return values?.map(value => ({
            value: value.value,
            label: value.value,
            fias: value.data.fias_id,
            zip: value.data.postal_code,
            cityAddress: value?.unrestricted_value ?? '',
        }));
    };

    const promiseOptionsCity = async (inputValue: string, cb: (res: any) => ISelectItems[]) => {
        try {
            const res = await DadataServices.getCity(inputValue, orderStore.data?.region?.fias ?? '');
            return cb(createOptionsCity(res));
        } catch (e) {
            return [];
        }
    };

    const handleChangeCity = (data: ISelectItems, { action }: { action: string }) => {
        if (['clear', 'select-option'].includes(action)) {
            pvzStore.setField('city', '');
            pvzStore.reset();
        }
        if (data) {
            pvzStore.reset();
            pvzStore.setField('city', data?.value);
            pvzStore.setField('postalCode', data?.zip ?? '');
            pvzStore.setField('fiasCity', data?.fias ?? '');
            pvzStore.setField('cityAddress', data?.cityAddress ?? '');
            pvzStore.checkOne('city');
        }
    };

    const getOptions = (name: string) => {
        // @ts-ignore
        const value = pvzStore.fields?.[name];
        return value ? { value, label: value } : null;
    };

    const variables = {
        cityFias: pvzStore.fields.fiasCity,
        weight_in_kg: (basketStore.weightInGrams / 1000).toFixed(2),
    };

    const { data, isFetched } = useGetPvz({
        variables,
        enabled: !!pvzStore.fields.fiasCity?.length,
    });

    const isNAN = (value: string) => !isNaN(parseFloat(value));

    const normalizePoints = (pointsFiltered: IGetPvz[] | undefined): IIGetPvzNormalize[] | [] => {
        if (!pointsFiltered && !Array.isArray(pointsFiltered)) return [];
        return pointsFiltered
            .filter(item => isNAN(item?.CoordX) && isNAN(item?.CoordY))
            .filter(item => item.DeliveryType_id === CODE_CDEK)
            .map(item => ({
                ...item,
                coords: [+item.CoordY, +item.CoordX],
                CompanyName: 'СДЭК',
            }));
    };

    const points = normalizePoints(data);

    const TABS = [
        { id: 0, label: 'Список', value: '0', disabled: !points?.length },
        { id: 1, label: 'Карта ', value: '1' },
    ];

    const TABS_FILTER = TABS.filter(tab => !tab.disabled);

    const messageError = orderStore.data?.deliveryTypes?.find(type => type?.code === deliveryStore.fields.deliveryCode)?.warningMessage ?? '';
    const message = 'Стоимость доставки будет рассчитана менеджером интернет-магазина после оформления заказа.';
    return (
        <>
            <div className={clsx(messageError?.length > 0 && 'blocked')}>
                <Htag as="h3" className="pvz__title">
                    {`Пункты выдачи: ${orderStore.data?.region?.name} ${isFetched ? `(${points?.length})` : ''}`}
                </Htag>
                {isMobile && (
                    <div className="pvz-mobile-tabs">
                        <TabControl tabItems={TABS_FILTER} handleClick={setIndexTab} activeTabCode={String(indexTab)} />
                    </div>
                )}
                <div className="pvz-search-select">
                    <div className="type-courier-field">
                        <CustomSelect
                            id="city"
                            options={promiseOptionsCity}
                            placeholder="Выберите город"
                            onChange={handleChangeCity}
                            value={getOptions('city')}
                            className={clsx(pvzStore.errors.city?.length > 0 && 'type-courier-field__select-error')}
                        />
                        {pvzStore.errors.city?.length > 0 && (
                            <div
                                dangerouslySetInnerHTML={{
                                    __html: pvzStore.errors.city,
                                }}
                                className="type-courier-field__error"
                            />
                        )}
                        {isFetched && !points?.length && (
                            <div className="type-courier-field__error">По вашему запросу не найдено пунктов выдачи. Попробуйте выбрать другой населенный пункт.</div>
                        )}
                    </div>
                </div>
                {/*<input*/}
                {/*    type="text"*/}
                {/*    className="pvz-search"*/}
                {/*    placeholder="Поиск по адресу"*/}
                {/*/>*/}
                {!isMobile && !points.length && (
                    <div className="pvz-desktop-container">
                        <DeliveryMap setSelectedPoint={pvzStore.choosePointActiveMap} listCompanyForMap={points} indexActivePlacemark={pvzStore.pointActiveMap} />
                    </div>
                )}
                {!isMobile && !!points.length && (
                    <div className="pvz-desktop-container">
                        <DeliveryMap setSelectedPoint={pvzStore.choosePointActiveMap} listCompanyForMap={points} indexActivePlacemark={pvzStore.pointActiveMap} />
                        <div className="pvz-desktop__result">
                            {!point?.Code ? (
                                <ItemList>
                                    {points?.length > 0 &&
                                        (points as IIGetPvzNormalize[])?.map(point => (
                                            <div key={point?.Code} onClick={() => pvzStore.choosePointActiveMap(point)}>
                                                <ItemCard
                                                    name={`Пункт ${point?.CompanyName} ${point?.Code}`}
                                                    address={point?.Address}
                                                    workingHours={point?.WorkTime.replace(',', `</br>`)}
                                                />
                                            </div>
                                        ))}
                                </ItemList>
                            ) : (
                                <ActiveItem
                                    name={`Пункт ${point?.CompanyName} ${point?.Code}`}
                                    workingHours={point?.WorkTime.replace(',', `</br>`)}
                                    address={point?.Address}
                                    weight={String(point?.MaxWeight) ?? '0'}
                                    reset={() => {
                                        pvzStore.resetMap();
                                        stopUpdatePrice();
                                        deliveryStore.resetCalculation();
                                    }}
                                />
                            )}
                        </div>
                    </div>
                )}
                {isMobile && (
                    <TabsPanels tabIndex={Number(indexTab)}>
                        <>
                            <div className="pvz-mobile-list">
                                <ItemList>
                                    {points?.length > 0 &&
                                        (points as IIGetPvzNormalize[])?.map(point => (
                                            <div key={point?.Code} onClick={() => pvzStore.choosePointActiveMap(point)}>
                                                <ItemCard
                                                    key={point?.Code}
                                                    name={`Пункт ${point?.CompanyName} ${point?.Code}`}
                                                    address={point?.Address}
                                                    workingHours={point?.WorkTime.replace(',', `</br>`)}
                                                />
                                            </div>
                                        ))}
                                </ItemList>
                            </div>
                            {point?.Code && (
                                <ActiveItem
                                    name={`Пункт ${point?.CompanyName} ${point?.Code}`}
                                    workingHours={point?.WorkTime.replace(',', `</br>`)}
                                    address={point?.Address}
                                    weight={String(point?.MaxWeight) ?? '0'}
                                />
                            )}
                        </>
                        <div>
                            <DeliveryMap setSelectedPoint={pvzStore.choosePointActiveMap} listCompanyForMap={points} indexActivePlacemark={pvzStore.pointActiveMap} />
                            {point?.Code && (
                                <ActiveItem
                                    name={`Пункт ${point?.CompanyName} ${point?.Code}`}
                                    workingHours={point?.WorkTime.replace(',', `</br>`)}
                                    address={point?.Address}
                                    weight={String(point?.MaxWeight) ?? '0'}
                                />
                            )}
                        </div>
                    </TabsPanels>
                )}
                {pvzStore.errors?.pvzCode?.length > 0 && points?.length > 0 && <div className="pvz__error">{pvzStore.errors.pvzCode}</div>}
            </div>
        </>
    );
}

export default observer(TypePvz);
