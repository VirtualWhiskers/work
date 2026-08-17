import clsx from 'clsx';
import React, { FC } from 'react';

import cn from './style.module.sass'

type RadioProps = {
    name: string;
    value?: string | number;
    label: string;
    customClass?: string;
    checked?: boolean;
    defaultChecked?: boolean;
    onChange?: () => void;
    disabled?: boolean;
    id: string;
};

const Radio: FC<RadioProps> = ({
    name,
    value,
    label,
    customClass,
    disabled,
    id,
    ...props
}) => {
    return (
        <div className={clsx(customClass)}>
            <input
                id={id}
                name={name}
                value={value}
                className={cn.input}
                type="radio"
                disabled={disabled}
                {...props}
            />
            <label
                htmlFor={id}
                className={clsx(
                    cn.label,
                    disabled && cn.labelDisabled
                )}
            >
                {label}
            </label>
        </div>
    );
};

export default Radio;
