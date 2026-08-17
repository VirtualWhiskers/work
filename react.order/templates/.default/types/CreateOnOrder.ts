import { ClientBankDetails } from './OrderSale';

export interface IDeliveryData {
    deliveryCode: string;
    courierData?: CourierData;
    sdekPvzData?: SdePvzData;
}

export interface ICreateOnOrder {
    bankDetails: ClientBankDetails;
    comment?: string;
    deliveryData: IDeliveryData;
}

export interface CourierData {
    postalCode: string;
    settlementPostalCode?: string;
    city: string;
    street: string;
    house: string;
    fullAddress: string;
}

export interface SdePvzData {
    pvzCode: string;
    cityAddress: string;
}
