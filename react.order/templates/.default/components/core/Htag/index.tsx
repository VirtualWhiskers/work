import clsx from 'clsx';
import React, { ReactNode } from 'react';

import './style.sass';

type THtag = {
    children: ReactNode;
    as?: 'h1' | 'h2' | 'h3';
    className?: string;
};

function Htag({ children, as = 'h1', className }: THtag) {
    const Tag = as || 'h1';
    const classNames = clsx(as, className);
    return <Tag className={classNames}>{children}</Tag>;
}

export default Htag;
