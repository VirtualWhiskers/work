import React, { ReactNode } from 'react';
import cn from './style.module.sass';
import clsx from 'clsx';

interface ITabs {
    children: ReactNode;
    className?: string;
}

function Tabs({ children, className }: ITabs) {
    return <div className={clsx(cn.tabsContainer, className)}>{children}</div>;
}
export default Tabs;
