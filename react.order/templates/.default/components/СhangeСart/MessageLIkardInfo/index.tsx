import React from 'react';

import cn from './style.module.sass';

import clsx from 'clsx';

type TMessageInfo = {
    currentDiscount: number;
    nextDiscount: number;
    addWeightInKg: string;
    className?: string;
    isMaxDiscount?: boolean;
};

function MessageLIkardInfo({ currentDiscount, nextDiscount, addWeightInKg, className, isMaxDiscount }: TMessageInfo) {
    return (
        <div className={clsx(cn.message, className)}>
            <img src="/local/templates/lukoil/images/basket/banner-likard-img.png" alt="" width="50px" height="50px" />
            <div className={cn.messageContainer}>
                <div className={cn.messageTitle}>
                    <div>Ваша скидка по&nbsp;программе лояльности</div>{' '}
                    <div>
                        ЛУКОЙЛ-Интер-Кард&nbsp;
                        {`${currentDiscount}%`}
                    </div>
                </div>
                {isMaxDiscount ? (
                    <div className={cn.messageText}>Вы достигли максимальной скидки {currentDiscount}%</div>
                ) : (
                    <div className={cn.messageText}>
                        Мы&nbsp;снижаем цену за&nbsp;вес каждой покупки. Закажите{' '}
                        <b>
                            <span>еще </span>
                            {addWeightInKg}
                            <span>&nbsp;килограмм</span>
                        </b>{' '}
                        и&nbsp;получите <b>скидку&nbsp;{`${nextDiscount}%`}</b>.
                    </div>
                )}
            </div>
        </div>
    );
}

export default MessageLIkardInfo;
