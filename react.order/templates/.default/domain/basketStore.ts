import { observable, action } from 'mobx';
import { RootStore } from './Store';
import { IBasketItem, IDiscountProgramData, IBasketData } from '../types/Basket';

class BasketStore {
    private rootStore: RootStore;
    constructor(rootStore: RootStore) {
        this.rootStore = rootStore;
    }
    @observable isPreorder = false;
    @observable items: IBasketItem[] | [] = [];
    @observable discountSum = 0;
    @observable totalSum = 0;
    @observable weightInGrams = 0;
    @observable tempItems: IBasketItem[] | [] = [];
    @observable discountPercent = 0;
    @observable totalSumWithDiscount = 0;
    @observable discountProgramData: IDiscountProgramData | null = null;

    @action
    load = (data: IBasketData) => {
        this.isPreorder = data?.basket.items.some(item => item?.quantity > item?.stock);
        this.items = data?.basket.items;
        this.discountSum = data?.basket.discountSum;
        this.weightInGrams = data?.basket.weightInGrams;
        this.totalSum = data?.basket.totalSum;
        this.tempItems = data?.basket.items;
        this.discountPercent = data?.basket?.discountPercent;
        this.totalSumWithDiscount = data?.basket?.totalSumWithDiscount;
        this.discountProgramData = data?.discountProgramData;
    };

    @action
    changeQuantity = (id: number, quantity: number) => {
        console.log('changeQuantity', id, quantity);
    };

    @action removeBasketItem = (id: number) => {
        console.log('removeBasketItem', id);
    };
}

export default BasketStore;
