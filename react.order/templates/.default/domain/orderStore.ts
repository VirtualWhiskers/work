import { observable, computed, action } from 'mobx';
import { RootStore } from './Store';
import { IOrderSale } from '../types/OrderSale';
import { ICreateOnOrder } from '../types/CreateOnOrder';

class OrderStore {
    private rootStore: RootStore;

    constructor(rootStore: RootStore) {
        this.rootStore = rootStore;
    }

    @observable
    disableButtonOrder = true;

    @observable
    data: IOrderSale | null = null;

    @observable
    comment = '';

    @observable
    isSends = false;

    @action setComment = (value: string) => {
        this.comment = value;
    };

    @action setIsSend = (status: boolean) => {
        this.isSends = status;
    };

    @computed get finalRequest(): ICreateOnOrder {
        const response = {
            bankDetails: {
                bik: this.rootStore.buyerStore.fields.bik,
                bankName: this.rootStore.buyerStore.fields.bankName,
                account: this.rootStore.buyerStore.fields.account,
            },
            comment: this.comment,
        };
        const deliveryData = {
            deliveryCode: this.rootStore.deliveryStore.deliveryCode,
            ...this.rootStore.deliveryStore.finalRequest,
        };
        return Object.assign({}, response, { deliveryData });
    }

    @computed get finalRequestCalc(): ICreateOnOrder {
        const response = {
            deliveryCode: this.rootStore.deliveryStore.deliveryCode,
        };
        const delivery = this.rootStore.deliveryStore.finalRequest;
        // @ts-ignore
        return { deliveryData: Object.assign({}, response, delivery) };
    }

    handleOrderClick = (fetch: (params: ICreateOnOrder) => void) => {
        this.disableButtonOrder = false;
        if (
            !this.rootStore.buyerStore.checkValid() ||
            !this.rootStore.deliveryStore.checkValid()
        ) {
            return (this.disableButtonOrder = true);
        }
        fetch(this.finalRequest);
    };

    @action
    load = (data: IOrderSale) => {
        // if(data?.region && data?.region?.name ) {
        //     const modificationRegionName = data?.region?.name.replace('г ', '');
        //     const region = {...data.region, name: modificationRegionName};
        //     this.data = { ...data, region: { ...region } };
        //     return;
        // }
        this.data = data;
        return;
    };

    // public get isValid() {
    //     console.log('this.rootStore.buyerStore', this.rootStore.buyerStore);
    //     return this.rootStore.buyerStore.iss;
    // }
}

export default OrderStore;
