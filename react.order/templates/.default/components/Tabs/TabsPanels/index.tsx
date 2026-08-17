import React, { ReactNode, Children, Fragment } from 'react';
import clsx from 'clsx';

interface ITabs {
    children?: ReactNode;
    tabIndex: number;
    className?: string;
}

function TabsPanels({ tabIndex, children, className }: ITabs) {
    return (
        <div className={clsx(className)}>
            {Children?.map(children, (Children, id) => {
                return tabIndex === id ? <Fragment key={id}>{Children}</Fragment> : <Fragment>{null}</Fragment>;
            })}
        </div>
    );
}

export default TabsPanels;
