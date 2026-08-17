import clsx from 'clsx';
import React, { ChangeEvent, forwardRef, RefObject, ReactNode } from 'react';
import './style.sass';

interface IInputText {
    id: string;
    label?: string | ReactNode;
    placeholder?: string;
    value?: string;
    error?: string;
    containerClass?: string;
    onBlurHandler?: (e: ChangeEvent<HTMLInputElement>) => void;
    onChangeHandler?: (e: ChangeEvent<HTMLInputElement>) => void;
    onFocusHandler?: (e: ChangeEvent<HTMLInputElement>) => void;
    ref?: RefObject<HTMLInputElement>;
    disabled?: boolean;
}

function Input(
    {
        id,
        label,
        placeholder,
        value,
        error,
        containerClass,
        onBlurHandler,
        onChangeHandler,
        onFocusHandler,
        disabled,
        ...rest
    }: IInputText,
    ref: React.Ref<HTMLInputElement> | null
) {
    return (
        <div className={clsx('basket-input-wrap', containerClass)}>
            {label && (
                <label htmlFor={id} className="basket-input__label">
                    {label}
                </label>
            )}
            <input
                ref={ref}
                type="text"
                id={id}
                placeholder={placeholder}
                value={value}
                className={clsx('basket-input', error && 'error')}
                onChange={onChangeHandler}
                onBlur={onBlurHandler}
                onFocus={onFocusHandler}
                disabled={disabled}
                {...rest}
            />
            {error && error?.length > 0 && (
                <div
                    dangerouslySetInnerHTML={{ __html: error ?? '' }}
                    className="error"
                />
            )}
        </div>
    );
}

export const InputText = forwardRef(Input);
