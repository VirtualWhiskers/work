import React, { CSSProperties } from 'react';
import './style.sass';

// @ts-ignore
import { ClearIndicatorProps } from 'react-select';

// @ts-ignore
import AsyncSelect from 'react-select/async';

interface ISelectItems {
    label: string;
    value: string;
    aouuid?: string;
    zip?: string;
    aouuidStreet: string;
}

interface IProps {
    placeholder?: string;
    options: unknown;
    onChange: (data: ISelectItems, { action }: { action: string }) => void;
    value: unknown;
    disabled?: boolean;

    [name: string]: unknown;
}

function IClose() {
    return (
        <svg
            width="6"
            height="6"
            viewBox="0 0 6 6"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
        >
            <path
                d="m3.94 3 1.533-1.526a.67.67 0 1 0-.946-.947L3 2.06 1.473.527a.67.67 0 0 0-.946.947L2.06 3 .527 4.527A.667.667 0 0 0 .744 5.62a.667.667 0 0 0 .73-.146L3 3.94l1.527 1.534a.667.667 0 0 0 1.092-.217.667.667 0 0 0-.146-.73L3.94 3Z"
                fill="#364153"
            />
        </svg>
    );
}

function Close() {
    return (
        <span className="custom-select-close">
            <IClose />
        </span>
    );
}

function ClearIndicator(props: ClearIndicatorProps<unknown, true>) {
    const {
        children = <Close />,
        getStyles,
        innerProps: { ref, ...restInnerProps },
    } = props;
    return (
        <div
            {...restInnerProps}
            ref={ref}
            style={getStyles('clearIndicator', props) as CSSProperties}
        >
            <div style={{ position: 'relative' }}>{children}</div>
        </div>
    );
}

function CustomSelect({
    placeholder,
    options,
    onChange,
    disabled,
    value,
    ...props
}: IProps) {
    const components = {
        IndicatorSeparator: null,
        DropdownIndicator: null,
        ClearIndicator: value ? ClearIndicator : null,
    };
    return (
        <AsyncSelect
            isSearchable
            isClearable
            loadOptions={options}
            onChange={onChange}
            // @ts-ignore
            noOptionsMessage={({ inputValue }) =>
                inputValue ? 'Ничего не найдено...' : null
            }
            placeholder={placeholder}
            classNamePrefix="custom-select-order"
            loadingMessage={() => 'Загрузка...'}
            components={components}
            isDisabled={disabled}
            value={value}
            {...props}
        />
    );
}

export default CustomSelect;
