import clsx from 'clsx';
import React, { ReactNode } from 'react';

import cn from './style.module.sass';

interface ICheckboxElement {
    id: string;
    name: string;
    label?: ReactNode;
    error?: string;
    disabled?: boolean;
    className?: string;
    // onChange: () => void;
    checked?: boolean;

    [key: string]: unknown;
}

function Checkbox({ id, name, label, error, disabled, className, checked, ...rest }: ICheckboxElement) {
    return (
        <div className={clsx(cn.checkboxWrap, className)}>
            <input
                id={id ?? name}
                name={name}
                type="checkbox"
                checked={checked}
                disabled={disabled}
                className={cn.checkboxInput}
                // onChange={onChange}
                {...rest}
            />
            <label htmlFor={id}>{label}</label>
            {error && error?.length > 0 && <span className={cn.checkboxError}>{error}</span>}
        </div>
    );
}

export default Checkbox;
