export interface IBasketData {
    basket: IBasket;
    discountProgramData: IDiscountProgramData;
}

export interface IBasket {
    isPreorder: boolean;
    items: IBasketItem[];
    weightInGrams: number;
    discountSum: number;
    discountPercent: number;
    totalSum: number;
    totalSumWithDiscount: number;
}

export interface IPacking {
    name: string;
    amountUnits: number;
    unitCapacity: string;
}

export interface IBasketItem {
    productId: number;
    productName: string;
    previewPicturePath: string;
    detailPicturePath: string;
    detailPageUrl: string;
    ksss: string;
    packing: IPacking;
    price: number;
    discountPrice: number;
    quantity: number;
    discountSum: number;
    discountPercent: number;
    sum: number;
    sumWithDiscount: number;
    weightUnitInGrams: number;
    stock: number;
}

export interface IDiscountProgramData {
    appliedDiscountPercent: number;
    appliedDiscountProgram: string;
    howToGetHigherDiscountPercent?: IHowToGetHigherDiscountPercent;
    loyaltyProgramData: unknown;
    licardData: unknown;
}

export interface IHowToGetHigherDiscountPercent {
    discountPercent: number;
    weightLevelInGrams: number;
    needAddWeightInGrams: number;
}
