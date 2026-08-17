import { EDeliveryCompanyCode, EDeliveryType } from '../utils/constants';

export interface IOrderSale {
    region: Region;
    deliveryTypes: Delivery[];
    bankDetails: ClientBankDetails;
    dealer: Dealer;
}

export interface Region {
    name: string;
    fias: string;
}

export interface IDeliveryTypeCompany {
    code: EDeliveryCompanyCode;
    name: string;
}

export interface IDeliveryOption {
    gidrobort?: boolean;
    minWeightInGrams?: number;
}

export interface Delivery {
    id: number;
    name: string;
    code: EDeliveryType;
    address?: string;
    enabled: boolean;
    warningMessage?: string;
    company: IDeliveryTypeCompany;
    options: IDeliveryOption;
}

export interface ClientBankDetails {
    bik: string;
    bankName: string;
    account: string;
}

export interface Dealer {
    id: number;
    name: string;
    phone: string;
    legalAddress: string;
    inn: string;
    kpp: string;
    ogrn: string;
    minWeightInGrams: number;
    bankDetails: BankDetails;
    company: string;
}

export interface BankDetails {
    account: string;
    bankName: string;
    bik: string;
    correspondentAccount: string;
}
