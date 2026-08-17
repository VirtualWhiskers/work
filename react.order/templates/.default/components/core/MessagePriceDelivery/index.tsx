import React from 'react';
import clsx from 'clsx';

import './style.sass';
import { priceToLocale } from '../../../utils/functions';

interface IMessagePriceDelivery {
    className?: string;
    priceDelivery: number;
    dateDelivery?: string;
}

function MessagePriceDelivery({
    className,
    priceDelivery,
    dateDelivery,
}: IMessagePriceDelivery) {
    const formatter = new Intl.DateTimeFormat('ru');
    const date = new Date(dateDelivery ?? '');
    return (
        <div className={clsx('placing-order-message-price', className)}>
            <div className="placing-order-message-price__col">
                <div className="placing-order-message-price__company">
                    Компания-перевозчик CDEK
                </div>
                {dateDelivery && dateDelivery?.length > 0 && date && (
                    <div className="placing-order-message-price__desc">
                        {`Ориентировочный срок доставки ${formatter.format(
                            date
                        )}`}
                    </div>
                )}
            </div>

            <div className="placing-order-message-price__price">
                {priceToLocale(priceDelivery ?? 0)}
            </div>
        </div>
    );
}

export default MessagePriceDelivery;
