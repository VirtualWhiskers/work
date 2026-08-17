import React, { ReactNode } from 'react';

import './style.sass';
import clsx from 'clsx';

interface IItemList {
    children: ReactNode;
    className?: string;
}

function ItemList({ children, className }: IItemList) {
    return <div className={clsx('map-item-list', className)}>{children}</div>;
}
export default ItemList;
