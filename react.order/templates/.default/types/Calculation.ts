// export interface ICalculation {
//     deliverySum: number;
//     discountSum: number;
//     productsSum: number;
//     totalSum: number;
//     needManagerForCalculateDelivery: boolean;
//     expectedDeliveryDate: string;
//     warnings: string[];
// }

import { IBasketItem } from './Basket';

export interface ICalculation {
    products: IBasketItem[];
    productsBaseSum: number;
    productsSum: number;
    priceDelivery: number;
    expectedDeliveryDate: string;
    discountSum: number;
    discountPercent: number;
    totalSum: number;
    totalSumWithDiscount: number;
    needManagerForCalculateDelivery: boolean;
    warnings: unknown[];
    bruttoWeightInGrams: number;
    deliveryData: DeliveryData;
}

export interface DeliveryData {
    deliveryCode: string;
    sdekPvzData: SdekPvzData;
    logLabTariffData: LogLabTariffData;
    deliveryAddress: string;
}

export interface SdekPvzData {
    pvzCode: string;
    postalCode: string;
    settlementPostalCode?: string;
    cityFias: string;
    cityAddress: string;
    trackData: any;
}

export interface LogLabTariffData {
    deliveryTypeId: number;
    tariffId: number;
    tariffName: string;
    totalCost: number;
    deliveryPeriodMax: number;
    deliveryPeriodMin: number;
    tariffType: number;
}
