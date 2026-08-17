import { observable, computed, action } from 'mobx';
import { object, string, ValidationError } from 'yup';
import { RootStore } from './Store';
import { IOrderSale } from '../types/OrderSale';

export interface IFields {
    bik: string;
    bankName: string;
    account: string;
}

export interface IBuyerStore {
    _fields: IFields;
    setField: (fieldName: keyof IFields, value: string) => void;
    fields: IFields;
    checkValid: () => boolean;
}

class BuyerStore implements IBuyerStore {
    schema = {
        bik: string()
            .required('Поле обязательно для заполнения')
            .matches(/^[0-9]{9}$/, 'Поле должно содержать 9 цифр'),
        bankName: string().required('Поле обязательно для заполнения'),
        account: string()
            .required('Поле обязательно для заполнения')
            .matches(/^[0-9]{20}$/, 'Поле должно содержать 20 цифр'),
    };

    validationSchema = object().shape({
        bik: this.schema.bik,
        bankName: this.schema.bankName,
        account: this.schema.account,
    });

    private rootStore: RootStore;

    constructor(rootStore: RootStore) {
        this.rootStore = rootStore;
    }

    @observable
    public _fields = {
        bik: '',
        bankName: '',
        account: '',
    };

    @observable
    errors = {
        bik: '',
        bankName: '',
        account: '',
    };

    @action setField = (fieldName: keyof IFields, value: string) => {
        this._fields[fieldName] = value;
    };

    @action checkOne = (fieldName: keyof IFields) => {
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
                        this.setError(
                            field.path as keyof IFields,
                            field.errors[0]
                        );
                    }
                });
            }
            return false;
        }
    };

    @action setError = (name: keyof IFields, message: string) => {
        this.errors[name] = message;
    };

    @computed
    public get fields() {
        return this._fields;
    }

    @computed
    public get isValid() {
        return this.validationSchema.isValidSync(this._fields, {
            abortEarly: false,
        });
    }

    @action load = (data: IOrderSale) => {
        const fields = data?.bankDetails;
        if (fields) {
            this._fields.bik = fields.bik ?? '';
            this._fields.bankName = fields.bankName ?? '';
            this._fields.account = fields.account ?? '';
        }
    };
}

export default BuyerStore;
