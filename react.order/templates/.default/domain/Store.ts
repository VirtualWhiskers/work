import BuyerStore from './buyerStore';
import OrderStore from './orderStore';
import BasketStore from './basketStore';
import { action, observable } from 'mobx';
import DeliveryStore from './deliveryStore';

export class RootStore {
    buyerStore = new BuyerStore(this);
    orderStore = new OrderStore(this);
    basketStore = new BasketStore(this);
    deliveryStore = new DeliveryStore(this);

    @observable
    dialerId: string | null = null;

    @observable
    fiasRegion: string | null = null;

    @action
    setDialerId = (id: string) => {
        this.dialerId = id;
    };

    @action
    setFiasRegion = (fias: string) => {
        this.fiasRegion = fias;
    };
}
