import React, { ChangeEvent } from 'react';
import './style.sass';
import CustomSelect from '../core/CustomSelect';
import { DadataServices, IDadataResponse } from '../../services/DadataServices';
import { observer } from 'mobx-react';
import { useStore } from '../../hooks/useStore';
import clsx from 'clsx';
import LinkDelivery from '../core/LinkDelivery';
import Checkbox from '../core/Checkbox';
import MessageInfoNew from '../СhangeСart/MessageInfo';
import DeliveryCourierLogLabStore from '../../domain/deliveryCourierLogLabStore';

export interface ISelectItems {
    label: string;
    value: string;
    fias?: string;
    zip?: string;
    cityAddress?: string;
}

function TypeCourierLoglab() {
    const { orderStore, basketStore, buyerStore, deliveryStore } = useStore();
    const deliveryCurrent = deliveryStore.current as DeliveryCourierLogLabStore;
    /*
     *
     * postalCode
     * city
     * street
     * house
     * fiasCity
     * */

    const createOptionsRegion = (values: IDadataResponse[]) => {
        if (!Array.isArray(values)) return [];
        return values?.map(value => ({
            value: value.data['region_with_type'],
            label: value.data['region_with_type'],
            fias: value.data['region_fias_id'],
        }));
    };

    const promiseOptionsRegion = async (inputValue: string, cb: (res: any) => ISelectItems[]) => {
        try {
            const res = await DadataServices.getRegion(inputValue);
            return cb(createOptionsRegion(res));
        } catch (e) {
            return [];
        }
    };

    const createOptionsCity = (values: IDadataResponse[]) => {
        if (!Array.isArray(values)) return [];
        return values?.map(value => ({
            value: value.value,
            label: value.value,
            fias: value.data.fias_id,
            zip: value.data.postal_code,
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

    const createOptionsStreet = (values: IDadataResponse[]) => {
        if (!Array.isArray(values)) return [];
        return values?.map(value => ({
            value: value.value,
            label: value.value,
            fias: value.data.fias_id,
            zip: value.data.postal_code,
        }));
    };

    const promiseOptionsStreet = async (inputValue: string, cb: (res: any) => ISelectItems[]) => {
        try {
            const res = await DadataServices.getStreet(inputValue, deliveryCurrent.fields.fiasCity);
            return cb(createOptionsStreet(res));
        } catch (e) {
            return [];
        }
    };

    const createOptionsHome = (values: IDadataResponse[]) => {
        if (!Array.isArray(values)) return [];
        return values?.map(value => ({
            value: value.value,
            label: value.value,
            zip: value.data.postal_code,
        }));
    };

    const promiseOptionsHome = async (inputValue: string, cb: (res: any) => ISelectItems[]) => {
        try {
            const res = await DadataServices.getHome(inputValue, deliveryCurrent.fields.fiasStreet);
            return cb(createOptionsHome(res));
        } catch (e) {
            return [];
        }
    };

    const handleChangeRegion = (data: ISelectItems, { action }: { action: string }) => {
        // const { handleFieldsCourier } = this.props;
        if (['clear', 'select-option'].includes(action)) {
            // handleFieldsCourier({
            //     city: '',
            //     zip: '',
            //     street: '',
            //     build: '',
            //     aouuid: '',
            //     fiasStreet: '',
            // });
            //    reset
        }
        if (data) {
            // save
            // handleFieldsCourier({
            //     region: data?.value,
            //     regionFias: data?.fias,
            // });
        }
    };

    const handleChangeCity = (data: ISelectItems, { action }: { action: string }) => {
        if (['clear', 'select-option'].includes(action)) {
            deliveryCurrent.setField('city', '');
            deliveryCurrent.setField('street', '');
            deliveryCurrent.setField('house', '');
            deliveryCurrent.setField('fiasCity', '');
            deliveryCurrent.resetCalculation();
        }
        if (data) {
            deliveryCurrent.setField('city', data?.value);
            deliveryCurrent.setField('postalCode', data?.zip ?? '');
            deliveryCurrent.setField('settlementPostalCode', data?.zip ?? '');
            deliveryCurrent.setField('fiasCity', data?.fias ?? '');
            deliveryCurrent.checkOne('city');
        }
    };

    const handleChangeStreet = (data: ISelectItems, { action }: { action: string }) => {
        if (['clear', 'select-option'].includes(action)) {
            deliveryCurrent.setField('street', '');
            deliveryCurrent.setField('house', '');
            deliveryCurrent.resetCalculation();
        }
        if (data) {
            deliveryCurrent.setField('street', data?.value);
            deliveryCurrent.setField('fiasStreet', data?.fias ?? '');
            deliveryCurrent.checkOne('street');
        }
    };

    const handleChangeHome = (data: ISelectItems, { action }: { action: string }) => {

        console.debug("handleChangeHome data local courier loglab", data, action)

        if (['clear', 'select-option'].includes(action)) {
            deliveryCurrent.setField('house', '');
            deliveryCurrent.resetCalculation();
        }
        if (data) {
            deliveryCurrent.setField('house', data.value);
            deliveryCurrent.setField('postalCode', data.zip ? data.zip : deliveryCurrent.fields?.settlementPostalCode);
            deliveryCurrent.checkOne('house');
        }
    };

    const getOptions = (name: string) => {
        // @ts-ignore
        const value = deliveryCurrent.fields?.[name];
        return value ? { value, label: value } : null;
    };

    const deliveryType = orderStore.data?.deliveryTypes?.find(type => type?.code === deliveryStore.fields.deliveryCode);
    const messageError = deliveryType?.warningMessage ?? '';
    const message = 'Стоимость доставки будет рассчитана менеджером интернет-магазина после оформления заказа.';
    const isGidrobort = deliveryType?.options?.gidrobort ?? false;

    return (
        <>
            <div className="type-courier-container">
                <LinkDelivery />
                <div className="type-courier">
                    <div className="type-courier-field">
                        <div className="type-courier-field__label">Регион доставки</div>
                        <CustomSelect
                            id="region"
                            options={promiseOptionsRegion}
                            placeholder="Регион доставки"
                            onChange={handleChangeRegion}
                            value={{
                                value: orderStore.data?.region.name,
                                label: orderStore.data?.region.name,
                            }}
                            disabled
                        />
                    </div>
                    <div className="type-courier-field">
                        <div className="type-courier-field__label">Город</div>
                        <CustomSelect
                            id="city"
                            options={promiseOptionsCity}
                            placeholder="Населённый пункт"
                            onChange={handleChangeCity}
                            value={getOptions('city')}
                            className={clsx(deliveryCurrent.errors.city?.length > 0 && 'type-courier-field__select-error')}
                            disabled={messageError?.length > 0}
                        />
                        {deliveryCurrent.errors.city?.length > 0 && (
                            <div
                                dangerouslySetInnerHTML={{
                                    __html: deliveryCurrent.errors.city,
                                }}
                                className="type-courier-field__error"
                            />
                        )}
                    </div>
                    <div className="type-courier-field">
                        <div className="type-courier-field__label">Улица/Населенный пункт</div>
                        <CustomSelect
                            id="street"
                            options={promiseOptionsStreet}
                            placeholder="Улица"
                            onChange={handleChangeStreet}
                            value={getOptions('street')}
                            className={clsx(deliveryCurrent.errors.street?.length > 0 && 'type-courier-field__select-error')}
                            disabled={!deliveryCurrent.fields.city.length}
                            isSearchable
                        />
                        {deliveryCurrent.errors.street?.length > 0 && (
                            <div
                                dangerouslySetInnerHTML={{
                                    __html: deliveryCurrent.errors.street,
                                }}
                                className="type-courier-field__error"
                            />
                        )}
                    </div>
                    <div className="type-courier-field type-courier-field--home">
                        <div className="type-courier-field__label">Дом</div>
                        <CustomSelect
                            id="house"
                            options={promiseOptionsHome}
                            placeholder="Номер дома"
                            onChange={handleChangeHome}
                            value={getOptions('house')}
                            disabled={!deliveryCurrent.fields.street.length}
                            className={clsx(deliveryCurrent.errors.house?.length > 0 && 'type-courier-field__select-error')}
                            isSearchable
                        />
                        {deliveryCurrent.errors.house?.length > 0 && (
                            <div
                                dangerouslySetInnerHTML={{
                                    __html: deliveryCurrent.errors.house,
                                }}
                                className="type-courier-field__error"
                            />
                        )}
                    </div>
                    {isGidrobort && (
                        <>
                            <Checkbox
                                id="gidrobort"
                                name="gidrobort"
                                checked={deliveryCurrent.fields.gidrobort}
                                label="Включить гидроборт в стоимость доставки"
                                onChange={(e: ChangeEvent<HTMLInputElement>) => {
                                    deliveryCurrent.setField('gidrobort', e.target.checked);
                                }}
                            />
                            {!deliveryCurrent.fields?.gidrobort && (
                                <MessageInfoNew text="Обратите внимание, при отсутствии выбора гидроборта транспортная компания не&nbsp;осуществляет разгрузку товара" />
                            )}
                        </>
                    )}
                </div>
            </div>
        </>
    );
}

export default observer(TypeCourierLoglab);
