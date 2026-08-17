import React from 'react';
import clsx from 'clsx';
import IconInfo from '../Icons/IconInfo';

import './style.sass';

interface IBuyerBankDetailsMessage {
    className?: string;
    message: string;
}

function MessageInfo({ className, message }: IBuyerBankDetailsMessage) {
    // const message =
    //     'Стоимость доставки будет рассчитана менеджером интернет-магазина после оформления заказа.';
    return (
        <div className={clsx('placing-order-message', className)}>
            <IconInfo />
            <div
                dangerouslySetInnerHTML={{ __html: message }}
                className="placing-order-message__text"
            />
        </div>
    );
}

export default MessageInfo;
