import clsx from 'clsx';
import React, { ReactNode, useState } from 'react';
import Collapsible from 'react-collapsible';

import './style.sass';

type TRollableBlock = {
    children: ReactNode;
    className?: string;
    isOpen?: boolean;
    disabled?: boolean;
    titleOpen: string;
    titleClose: string;
    otherElement?: ReactNode;
};

function IconArrow() {
    return (
        <svg
            width="13"
            height="14"
            viewBox="0 0 13 14"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
        >
            <path d="M11 9.5L6.5 5.5L2 9.5" stroke="#D2233C" />
        </svg>
    );
}

function RollableBlock({
    className,
    children,
    isOpen = false,
    disabled,
    titleOpen,
    titleClose,
    otherElement,
}: TRollableBlock) {
    const [open, setOpen] = useState(() => isOpen);

    return (
        <>
            <Collapsible
                open={open}
                className="rollable-block"
                trigger={<>{null}</>}
            >
                {children}
            </Collapsible>
            <div className={clsx('rollable-block__container', open && 'open')}>
                <button
                    type="button"
                    className={clsx(
                        'rollable-block__button',
                        disabled && 'disable',
                        className
                    )}
                    onClick={() => setOpen(prev => !prev)}
                >
                    <span>{!open ? titleOpen : titleClose}</span>
                    <IconArrow />
                </button>
                {otherElement}
            </div>
        </>
    );
}

export default RollableBlock;
