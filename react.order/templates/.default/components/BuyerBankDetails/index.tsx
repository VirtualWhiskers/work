import React, { useEffect, useState } from 'react';
import Htag from '../core/Htag';
import { InputText } from '../core/InputText';
import MessageInfo from '../core/MessageInfo';
import IconQuestion from '../core/Icons/IconQuestion';
import ReactTooltip from 'react-tooltip';

import './style.sass';
import { useStore } from '../../hooks/useStore';
import { observer } from 'mobx-react';
import { useHookFormMask, withMask } from 'use-mask-input';
import { useBank } from '../../hooks/queries/useBank';

function LabelBik() {
    const message = 'БИК – девятизначный уникальный код кредитной организации. Для РФ первые две цифры БИК – 04';
    return (
        <span className="buyer-details__label">
            <span>БИК банка</span>
            <span data-tip={message} data-for="bik-tooltip">
                <IconQuestion />
            </span>
            <ReactTooltip id="bik-tooltip" place="top" className="buyer-details__label-message" />
        </span>
    );
}

/*
* {...registerWithMask('BIK', '049999999', {
                        required: 'Поле обязательно для заполнения',
                        pattern: {
                            value: /^[0-9]{9}$/,
                            message: 'Поле должно содержать 9 цифр',
                        },
                    })}
* */

/*
    * {...registerWithMask('RC', '99999999999999999999', {
                        required: 'Поле обязательно для заполнения',
                        pattern: {
                            value: /^[0-9]{20}$/,
                            message: 'Поле должно содержать 20 цифр',
                        },
                    })}
    * */

function BuyerBankDetails() {
    const message = `Оплата производится по&nbsp;безналичному расчету на&nbsp;основании выставленного счета.<br/>После подтверждения заказа оператором вам будет выслан счет на&nbsp;электронную почту`;
    const { buyerStore } = useStore();

    const [isRequestBik, setIsRequestBik] = useState(false);

    const variables = {
        bik: buyerStore.fields.bik,
    };

    const { data } = useBank({ variables, enabled: isRequestBik });

    useEffect(() => {
        if (data && data?.value?.length > 0) {
            // setValue('bankName', data?.value);
            buyerStore.setField('bankName', data?.value);
            buyerStore.checkOne('bankName');
        }
    }, [data?.value]);

    return (
        <div className="buyer-details">
            <Htag as="h2" className="buyer-details__title">
                Банковские реквизиты покупателя
            </Htag>
            <div className="buyer-details-box">
                <InputText
                    id="BIK"
                    placeholder="Бик"
                    error={buyerStore.errors.bik}
                    label={<LabelBik />}
                    onBlurHandler={() => {
                        buyerStore.checkOne('bik');
                        setIsRequestBik(() => /^[0-9]{9}$/.test(buyerStore.fields.bik));
                    }}
                    onChangeHandler={e => {
                        const value = e.target.value;
                        buyerStore.setField('bik', value);
                        setIsRequestBik(() => /^[0-9]{9}$/.test(value));
                    }}
                    value={buyerStore.fields.bik}
                    ref={withMask('049999999')}
                />
                <InputText
                    id="NAME_BANK"
                    placeholder="Юридическое наименование банка"
                    error={buyerStore.errors.bankName}
                    label="Наименование банка"
                    onBlurHandler={() => buyerStore.checkOne('bankName')}
                    onChangeHandler={e => buyerStore.setField('bankName', e.target.value)}
                    value={buyerStore.fields.bankName}
                />
                <InputText
                    id="RC"
                    placeholder="Расчетный счет"
                    error={buyerStore.errors.account}
                    label="Расчетный счет"
                    onBlurHandler={() => buyerStore.checkOne('account')}
                    onChangeHandler={e => buyerStore.setField('account', e.target.value)}
                    value={buyerStore.fields.account}
                    ref={withMask('99999999999999999999')}
                />
            </div>
            <div className="buyer-details-message__wrap">
                <MessageInfo message={message} />
            </div>
        </div>
    );
}

export default observer(BuyerBankDetails);
