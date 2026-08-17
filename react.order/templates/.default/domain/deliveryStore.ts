import { action, computed, observable } from 'mobx';
import { RootStore } from './Store';
import { object, string, ValidationError } from 'yup';
import { EDeliveryType } from '../utils/constants';
import { ICalculation } from '../types/Calculation';
import DeliveryPvzStore from './deliveryPvzStore';
import DeliveryCourierStore from './deliveryCourierStore';
import DeliveryCourierLogLabStore from './deliveryCourierLogLabStore';

export interface IFieldsDelivery {
    deliveryCode: string | EDeliveryType;
}

class DeliveryStore {
    private rootStore: RootStore;
    public [EDeliveryType.COURIER]: DeliveryCourierStore;
    public [EDeliveryType.PVZ]: DeliveryPvzStore;
    public [EDeliveryType.COURIER_LOGLAB]: DeliveryCourierLogLabStore;

    constructor(rootStore: RootStore) {
        this.rootStore = rootStore;
        this[EDeliveryType.PVZ] = new DeliveryPvzStore(rootStore);
        this[EDeliveryType.COURIER] = new DeliveryCourierStore(rootStore);
        this[EDeliveryType.COURIER_LOGLAB] = new DeliveryCourierLogLabStore(rootStore);
    }

    schema = {
        deliveryCode: string().required('Поле обязательно для заполнения'),
    };

    validationSchema = object().shape({
        deliveryCode: this.schema.deliveryCode,
    });

    @observable
    deliveryCode: EDeliveryType = EDeliveryType.PICKUP;

    @observable
    _fields = {
        deliveryCode: '',
    };

    @observable
    errors = {
        deliveryCode: '',
    };

    @action setField = (fieldName: keyof IFieldsDelivery, value: string) => {
        this._fields[fieldName] = value;
    };

    @action checkOne = (fieldName: keyof IFieldsDelivery) => {
        try {
            this.setError(fieldName, '');
            this.validationSchema.validateSync(
                { [fieldName]: this._fields[fieldName] },
                {
                    abortEarly: false,
                }
            );
        } catch (e) {
            if (e instanceof ValidationError) {
                const field = e.inner.find(item => item.path === fieldName);
                if (field) {
                    this.setError(fieldName, field.errors[0]);
                }
            }
        }
    };

    @action checkValid = () => {
        if (typeof this.current !== 'undefined') {
            return this.current.checkValid();
        }
        return this.deliveryCode === EDeliveryType.PICKUP;

        // try {
        //     this.validationSchema.validateSync(this._fields, {
        //         abortEarly: false,
        //     });
        //     return true;
        // } catch (e) {
        //     if (e instanceof ValidationError) {
        //         e.inner.forEach(field => {
        //             if (field.path in this._fields) {
        //                 this.setError(
        //                     field.path as keyof IFieldsDelivery,
        //                     field.errors[0]
        //                 );
        //             }
        //         });
        //     }
        //     return false;
        // }
    };

    @action setError = (name: keyof IFieldsDelivery, message: string) => {
        this.errors[name] = message;
    };

    @computed
    public get fields() {
        return this._fields;
    }

    @action
    setDeliveryCode = (code: EDeliveryType) => {
        this.deliveryCode = code;
        this._fields.deliveryCode = code;
        // this.reset();
    };

    @computed
    public get current() {
        const code = this.deliveryCode as Exclude<EDeliveryType, EDeliveryType.PICKUP>;
        return this[code];
    }

    @computed get finalRequest() {
        if (typeof this.current === 'undefined') {
            return null;
        }
        return this.current?.finalRequest;
    }

    reset = () => {
        if (typeof this.current === 'undefined') {
            return;
        }
        this.current.reset();
        this.resetCalculation();
        // Object.keys(this._fields).forEach(key => {
        //     if (['deliveryCode'].includes(key)) return;
        //     this._fields[key as keyof IFieldsDelivery] = '';
        // });
    };

    @action setCalculation = (data: ICalculation) => {
        if (typeof this.current === 'undefined') {
            return;
        }
        return this.current.setCalculation(data);
    };

    @action resetCalculation = () => {
        if (typeof this.current === 'undefined') {
            return;
        }
        this.current.calculation = null;
    };

    @computed
    public get calculation() {
        if (typeof this.current === 'undefined') {
            return;
        }
        return this.current.calculation;
    }

    @computed
    public get isValid() {
        return this.validationSchema.isValidSync(this._fields, {
            abortEarly: false,
        });
    }
}

export default DeliveryStore;
