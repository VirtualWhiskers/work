import React from 'react';
import clsx from 'clsx';

import cn from './style.module.sass';

type TLabelDiscount = {
    className?: string;
    discount: number;
};

function LabelDiscount({ className, discount }: TLabelDiscount) {
    return <div className={clsx(cn.label, className)}>{`${discount}%`}</div>;
}

export default LabelDiscount;
