import clsx from 'clsx';
import React, { ChangeEvent, forwardRef, RefObject } from 'react';
import './style.sass';

interface ITextAreaElement {
    id: string;
    label?: string;
    placeholder?: string;
    value?: string;
    error?: string;
    containerClass?: string;
    onBlurHandler?: (e: ChangeEvent<HTMLTextAreaElement>) => void;
    onChangeHandler?: (e: ChangeEvent<HTMLTextAreaElement>) => void;
    onFocusHandler?: (e: ChangeEvent<HTMLTextAreaElement>) => void;
    ref?: RefObject<HTMLTextAreaElement>;
    disabled?: boolean;
    [key: string]: unknown;
}

function TextAreaElement(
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
    }: ITextAreaElement,
    ref: React.Ref<HTMLTextAreaElement> | null
) {
    return (
        <div className={clsx('basket-textarea-wrap', containerClass)}>
            {label && (
                <label htmlFor={id} className="basket-textarea__label">
                    {label}
                </label>
            )}
            <textarea
                ref={ref}
                id={id}
                placeholder={placeholder}
                value={value}
                className={clsx('basket-textarea', error && 'error')}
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

export const TextArea = forwardRef(TextAreaElement);
