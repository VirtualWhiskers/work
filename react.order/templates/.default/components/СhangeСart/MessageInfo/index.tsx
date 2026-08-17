import React from 'react';

import './style.sass';

import clsx from 'clsx';
import IconInfoMessage from '../../core/Icons/IconInfoMessage';

type TMessageInfo = {
    text: string;
    className?: string;
};

function MessageInfoNew({ text, className }: TMessageInfo) {
    return (
        <div className={clsx('change-cart-info', className)}>
            <IconInfoMessage />
            <div className="change-cart-info__text">{text}</div>
        </div>
    );
}

export default MessageInfoNew;
