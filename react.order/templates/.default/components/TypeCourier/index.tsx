import React from 'react';
import './style.sass';
import CustomSelect from '../core/CustomSelect';
import { DadataServices, IDadataResponse } from '../../services/DadataServices';
import { observer } from 'mobx-react';
import { useStore } from '../../hooks/useStore';
import clsx from 'clsx';
import LinkDelivery from '../core/LinkDelivery';
import Checkbox from '../core/Checkbox';
import DeliveryCourierStore from '../../domain/deliveryCourierStore';

export interface ISelectItems {
    label: string;
    value: string;
    fias?: string;
    cityFias?: string;
    settlementFias?: string;
    zip?: string;
    cityAddress?: string;
}

function TypeCourier() {
    const { orderStore, basketStore, buyerStore, deliveryStore, fiasRegion, dialerId } = useStore();
    const deliveryCurrent = deliveryStore.current as DeliveryCourierStore;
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
            cityFias: value.data.city_fias_id,
            settlementFias: value.data.settlement_fias_id,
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
            const extraFias = {
                ...(orderStore.data?.region?.fias && { regionFias: orderStore.data?.region?.fias }),
                cityFias: deliveryCurrent.fields.fiasCity,
                settlementFias: deliveryCurrent.fields.fiasSettlement,
            };
            const res = await DadataServices.getHome(inputValue, deliveryCurrent.fields.fiasStreet, extraFias);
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
            deliveryCurrent.setField('fiasSettlement', '');
            deliveryStore.resetCalculation();
        }
        if (data) {
            deliveryCurrent.setField('city', data?.value);
            deliveryCurrent.setField('postalCode', data?.zip ?? '');
            deliveryCurrent.setField('settlementPostalCode', data?.zip ?? '');
            deliveryCurrent.setField('fiasCity', data?.fias ?? '');
            deliveryCurrent.setField('fiasSettlement', data?.settlementFias ?? data?.cityFias ?? '');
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

    const handleChangeNoStreet = (e: React.ChangeEvent<HTMLInputElement>) => {
        const checked = e.target.checked;
        deliveryCurrent.setNoStreet(checked);
        deliveryCurrent.setField('house', '');
        deliveryCurrent.setError('house', '');
        deliveryCurrent.setField('postalCode', deliveryCurrent.fields.settlementPostalCode);
        if (checked) {
            deliveryCurrent.setField('street', '');
            deliveryCurrent.setField('fiasStreet', '');
            deliveryCurrent.setError('street', '');
        }
        deliveryCurrent.resetCalculation();
    };

    const getOptions = (name: string) => {
        // @ts-ignore
        const value = deliveryCurrent.fields?.[name];
        return value ? { value, label: value } : null;
    };

    const messageError = orderStore.data?.deliveryTypes?.find(type => type?.code === deliveryStore.fields.deliveryCode)?.warningMessage ?? '';

    const isLoglab = orderStore.data?.dealer.id === 2180;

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
                            disabled={!deliveryCurrent.fields.city.length || deliveryCurrent.noStreet}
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
                        <Checkbox
                            id="noStreet"
                            name="noStreet"
                            label="Отсутствует улица по адресу"
                            className="type-courier-field__checkbox"
                            checked={deliveryCurrent.noStreet}
                            onChange={handleChangeNoStreet}
                        />
                    </div>
                    <div className="type-courier-field type-courier-field--home">
                        <div className="type-courier-field__label">Дом</div>
                        <CustomSelect
                            id="house"
                            options={promiseOptionsHome}
                            placeholder="Номер дома"
                            onChange={handleChangeHome}
                            value={getOptions('house')}
                            disabled={!deliveryCurrent.fields.city.length || (!deliveryCurrent.fields.street.length && !deliveryCurrent.noStreet)}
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
                    {/*<InputText*/}
                    {/*    id="region"*/}
                    {/*    placeholder="Регион доставки"*/}
                    {/*    error=""*/}
                    {/*    label="Регион доставки"*/}
                    {/*/>*/}
                    {/*<InputText*/}
                    {/*    id="city"*/}
                    {/*    placeholder="Населённый пункт"*/}
                    {/*    error=""*/}
                    {/*    label="Населённый пункт"*/}
                    {/*/>*/}
                    {/*<InputText*/}
                    {/*    id="street"*/}
                    {/*    placeholder="Улица"*/}
                    {/*    error=""*/}
                    {/*    label="Улица"*/}
                    {/*/>*/}
                    {/*<InputText*/}
                    {/*    id="house"*/}
                    {/*    placeholder="Номер дома"*/}
                    {/*    error=""*/}
                    {/*    label="Дом"*/}
                    {/*    containerClass="type-courier-house"*/}
                    {/*/>*/}
                </div>
            </div>
            {/*{isLoglab && <MessageInfoNew text="Транспортная компания не&nbsp;осуществляет разгрузку товара" className="type-courier-message__container" />}*/}
        </>
    );
}

export default observer(TypeCourier);
