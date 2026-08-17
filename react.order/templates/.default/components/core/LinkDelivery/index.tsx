import React from 'react';
import cn from './style.module.sass';
import clsx from 'clsx';

type TLinkDelivery = {
    className?: string;
};

function LinkDelivery({ className }: TLinkDelivery) {
    return (
        <a href="/page/dostavka-i-samovyvoz/" target="_blank" className={clsx(cn.link, className)}>
            Информация о доставке
        </a>
    );
}

export default LinkDelivery;
