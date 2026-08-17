import { action, computed, observable } from 'mobx';
import { RootStore } from './Store';
import { boolean, object, string, ValidationError } from 'yup';
import { ICalculation } from '../types/Calculation';

export interface IFieldsDeliveryCourierLog {
    postalCode: string;
    settlementPostalCode?: string;
    city: string;
    fiasCity: string;
    fiasSettlement: string;
    street: string;
    fiasStreet: string;
    house: string;
    gidrobort: boolean;
}

class DeliveryCourierLogLabStore {
    private rootStore: RootStore;

    constructor(rootStore: RootStore) {
        this.rootStore = rootStore;
    }

    schema = {
        postalCode: string().required('Поле обязательно для заполнения'),
        city: string().required('Поле обязательно для заполнения'),
        fiasCity: string().required('Поле обязательно для заполнения'),
        fiasSettlement: string().optional(),
        street: string().required('Поле обязательно для заполнения'),
        fiasStreet: string().optional(),
        house: string().required('Поле обязательно для заполнения'),
        gidrobort: boolean().optional(),
    };

    validationSchema = object().shape({
        postalCode: this.schema.postalCode,
        city: this.schema.city,
        street: this.schema.street,
        fiasStreet: this.schema.fiasStreet,
        house: this.schema.house,
        fiasCity: this.schema.fiasCity,
        fiasSettlement: this.schema.fiasSettlement,
        gidrobort: this.schema.gidrobort,
    });

    @observable
    _fields = {
        postalCode: '',
        city: '',
        fiasCity: '',
        fiasSettlement: '',
        street: '',
        fiasStreet: '',
        house: '',
        gidrobort: false,
        settlementPostalCode: '',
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
        gidrobort: '',
    };

    @observable
    calculation: ICalculation | null = null;

    @action setField = (fieldName: keyof IFieldsDeliveryCourierLog, value: string | boolean) => {
        if (typeof value === 'boolean' && fieldName === 'gidrobort') {
            return (this._fields[fieldName] = value);
        }
        if (typeof value === 'string' && fieldName !== 'gidrobort') {
            return (this._fields[fieldName] = value);
        }
        return;
    };

    @action setError = (name: keyof IFieldsDeliveryCourierLog, message: string) => {
        this.errors[name] = message;
    };

    @computed
    public get fields() {
        return this._fields;
    }

    @computed get finalRequest() {
        const modificationRegionName = this.rootStore.orderStore?.data?.region?.name.replace('г ', '');
        const city = this.rootStore.orderStore?.data?.region?.name === this._fields.city ? this._fields.city : `${modificationRegionName}, ${this._fields.city}`;
        const fullAddress = `${this._fields.postalCode}, ${city}, ${this._fields.street}, ${this._fields.house}`;
        return {
            courierLogLabData: {
                postalCode: this._fields.postalCode,
                city: this._fields.city,
                street: this._fields.street,
                house: this._fields.house,
                fullAddress,
                cityFias: this._fields.fiasCity,
                gidrobort: this._fields.gidrobort,
            },
        };
    }

    reset = () => {
        Object.keys(this._fields).forEach(key => {
            if (key !== 'gidrobort') {
                return (this._fields[key as keyof Omit<IFieldsDeliveryCourierLog, 'gidrobort'>] = '');
            }
            return (this._fields[key] = false);
        });
        this.resetError();
    };

    resetError = () => {
        Object.keys(this._fields).forEach(key => {
            this.errors[key as keyof IFieldsDeliveryCourierLog] = '';
        });
    };

    @action setCalculation = (data: ICalculation) => {
        this.calculation = data;
    };

    @action resetCalculation = () => {
        this.calculation = null;
    };

    @action checkOne = (fieldName: keyof IFieldsDeliveryCourierLog) => {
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
                        this.setError(field.path as keyof IFieldsDeliveryCourierLog, field.errors[0]);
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

export default DeliveryCourierLogLabStore;
