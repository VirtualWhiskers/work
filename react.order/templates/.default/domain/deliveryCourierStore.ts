import { action, computed, observable } from 'mobx';
import { RootStore } from './Store';
import { object, string, ValidationError } from 'yup';
import { ICalculation } from '../types/Calculation';

export interface IFieldsDeliveryCourier {
    postalCode: string;
    settlementPostalCode: string;
    city: string;
    fiasCity: string;
    fiasSettlement: string;
    street: string;
    fiasStreet: string;
    house: string;
}

class DeliveryCourierStore {
    private rootStore: RootStore;

    constructor(rootStore: RootStore) {
        this.rootStore = rootStore;
    }

    schema = {
        postalCode: string().required('Поле обязательно для заполнения'),
        settlementPostalCode: string().optional(),
        city: string().required('Поле обязательно для заполнения'),
        fiasCity: string().required('Поле обязательно для заполнения'),
        fiasSettlement: string().optional(),
        street: string().required('Поле обязательно для заполнения'),
        fiasStreet: string().optional(),
        house: string().required('Поле обязательно для заполнения'),
    };

    @computed
    get validationSchema() {
        return object().shape({
            postalCode: this.schema.postalCode,
            settlementPostalCode: this.schema.settlementPostalCode,
            city: this.schema.city,
            street: this.noStreet ? string().optional() : this.schema.street,
            fiasStreet: this.schema.fiasStreet,
            house: this.schema.house,
            fiasCity: this.schema.fiasCity,
            fiasSettlement: this.schema.fiasSettlement,
        });
    }

    @observable
    _fields = {
        postalCode: '',
        settlementPostalCode: '',
        city: '',
        fiasCity: '',
        fiasSettlement: '',
        street: '',
        fiasStreet: '',
        house: '',
    };

    @observable
    errors = {
        postalCode: '',
        settlementPostalCode: '',
        city: '',
        fiasCity: '',
        fiasSettlement: '',
        street: '',
        fiasStreet: '',
        house: '',
    };

    @observable
    noStreet = false;

    @observable
    calculation: ICalculation | null = null;

    @action setField = (fieldName: keyof IFieldsDeliveryCourier, value: string) => {
        this._fields[fieldName] = value;
    };

    @action setNoStreet = (value: boolean) => {
        this.noStreet = value;
    };

    @action setError = (name: keyof IFieldsDeliveryCourier, message: string) => {
        this.errors[name] = message;
    };

    @computed
    public get fields() {
        return this._fields;
    }

    @computed get finalRequest() {
        const modificationRegionName = this.rootStore.orderStore?.data?.region?.name.replace('г ', '');
        const city = this.rootStore.orderStore?.data?.region?.name === this._fields.city ? this._fields.city : `${modificationRegionName}, ${this._fields.city}`;
        const streetPart = this._fields.street ? `, ${this._fields.street}` : '';
        const fullAddress = `${this._fields.postalCode}, ${city}${streetPart}, ${this._fields.house}`;
        return {
            courierData: {
                postalCode: this._fields.postalCode,
                city: this._fields.city,
                street: this._fields.street,
                house: this._fields.house,
                fullAddress,
                cityFias: this._fields.fiasCity,
            },
        };
    }

    reset = () => {
        Object.keys(this._fields).forEach(key => {
            this._fields[key as keyof IFieldsDeliveryCourier] = '';
        });
        this.noStreet = false;
        this.resetError();
    };

    resetError = () => {
        Object.keys(this._fields).forEach(key => {
            this.errors[key as keyof IFieldsDeliveryCourier] = '';
        });
    };

    @action setCalculation = (data: ICalculation) => {
        this.calculation = data;
    };

    @action resetCalculation = () => {
        this.calculation = null;
    };

    @action checkOne = (fieldName: keyof IFieldsDeliveryCourier) => {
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
                        this.setError(field.path as keyof IFieldsDeliveryCourier, field.errors[0]);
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

export default DeliveryCourierStore;
