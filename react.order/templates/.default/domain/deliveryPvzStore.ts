import { action, computed, observable } from 'mobx';
import { RootStore } from './Store';
import { object, string, ValidationError } from 'yup';
import { IIGetPvzNormalize } from '../types/GetPvz';
import { ICalculation } from '../types/Calculation';

export interface IDeliveryPvzStore {
    postalCode: string;
    city: string;
    fiasCity: string;
    pvzCode: string;
    cityAddress: string;
    maxWeight: string;
}

class DeliveryPvzStore {
    private rootStore: RootStore;

    constructor(rootStore: RootStore) {
        this.rootStore = rootStore;
    }

    schema = {
        city: string().required('Поле обязательно для заполнения'),
        postalCode: string().optional(),
        fiasCity: string().required('Поле обязательно для заполнения'),
        pvzCode: string().required('Выберите точку на карте'),
        cityAddress: string().optional(),
        maxWeight: string().optional(),
    };

    validationSchema = object().shape({
        city: this.schema.city,
        fiasCity: this.schema.fiasCity,
        pvzCode: this.schema.pvzCode,
        cityAddress: this.schema.cityAddress,
        maxWeight: this.schema.maxWeight,
    });

    @observable
    pointActiveMap: null | IIGetPvzNormalize = null;

    @observable
    _fields = {
        deliveryCode: '',
        postalCode: '',
        city: '',
        fiasCity: '',
        pvzCode: '',
        cityAddress: '',
        maxWeight: '',
    };

    @observable
    errors = {
        deliveryCode: '',
        postalCode: '',
        city: '',
        fiasCity: '',
        pvzCode: '',
        cityAddress: '',
        maxWeight: '',
    };

    @observable
    calculation: ICalculation | null = null;

    @action setField = (fieldName: keyof IDeliveryPvzStore, value: string) => {
        this._fields[fieldName] = value;
    };

    @action setError = (name: keyof IDeliveryPvzStore, message: string) => {
        this.errors[name] = message;
    };

    @computed
    public get fields() {
        return this._fields;
    }

    @action
    choosePointActiveMap = (point: IIGetPvzNormalize) => {
        this.pointActiveMap = point;
        this._fields.pvzCode = point?.Code;
        this._fields.city = point?.City;
        this._fields.fiasCity = point?.FIAS;
        this._fields.maxWeight = point?.MaxWeight;
    };

    @computed get finalRequest() {
        return {
            sdekPvzData: {
                pvzCode: this._fields.pvzCode ?? '',
                postalCode: this._fields.postalCode ?? '',
                cityFias: this._fields.fiasCity ?? '',
                cityAddress: this._fields.cityAddress ?? '',
            },
        };
    }

    resetMap = () => {
        this.pointActiveMap = null;
        this._fields.pvzCode = '';
        this._fields.maxWeight = '';
    };

    reset = () => {
        this.pointActiveMap = null;
        Object.keys(this._fields).forEach(key => {
            this._fields[key as keyof IDeliveryPvzStore] = '';
        });
        this.resetError();
        this.resetCalculation();
    };

    resetError = () => {
        Object.keys(this._fields).forEach(key => {
            this.errors[key as keyof IDeliveryPvzStore] = '';
        });
    };

    @action setCalculation = (data: ICalculation) => {
        this.calculation = data;
    };

    @action resetCalculation = () => {
        this.calculation = null;
    };

    @action checkOne = (fieldName: keyof IDeliveryPvzStore) => {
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
        try {
            this.validationSchema.validateSync(this._fields, {
                abortEarly: false,
            });
            return true;
        } catch (e) {
            if (e instanceof ValidationError) {
                e.inner.forEach(field => {
                    if (field.path in this._fields) {
                        this.setError(field.path as keyof IDeliveryPvzStore, field.errors[0]);
                    }
                });
            }
            return false;
        }
    };

    @computed
    public get isValid() {
        return this.validationSchema.isValidSync(this._fields, {
            abortEarly: false,
        });
    }
}

export default DeliveryPvzStore;
