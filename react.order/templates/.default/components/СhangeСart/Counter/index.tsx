import clsx from 'clsx';
import React from 'react';
import './style.sass';

function IconPlus() {
    return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path fillRule="evenodd" clipRule="evenodd" d="M11 13L11 17H13V13H17V11H13V7H11L11 11H7V13H11Z" fill="currentColor" />
        </svg>
    );
}

function IconMinus() {
    return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="7" y="11" width="10" height="2" fill="currentColor" />
        </svg>
    );
}

function debounce<Params extends any[]>(func: (...args: Params) => any, ms = 250) {
    // @ts-ignore
    let timer: any;
    return (...args: Params) => {
        clearTimeout(timer);
        timer = setTimeout(() => {
            // @ts-ignore
            func.apply(this, args);
        }, ms);
    };
}

type TCounter = {
    quantity: number;
    handleChangeQuantity: (value: number) => void;
    remnants: number;
    className?: string;
    isLoglab?: boolean;
};

function Counter({ quantity, handleChangeQuantity, className, remnants, isLoglab }: TCounter) {
    const debouncedHandleQuantity = debounce(handleChangeQuantity, 300);
    return (
        <div className={clsx('basket-card-counter-box')}>
            <div className={clsx('basket-card-counter', className)}>
                <button type="button" className={clsx('basket-card-counter__btn', quantity <= 1 && 'inactive')} onClick={() => debouncedHandleQuantity(quantity - 1)}>
                    <IconMinus />
                </button>
                <div className="basket-card-counter__num">
                    <input value={quantity} onChange={e => handleChangeQuantity(Number(e.target.value.replace(/[^0-9]/g, '')))} className="basket-card-counter__input" />
                </div>
                <button
                    type="button"
                    className={clsx('basket-card-counter__btn', !isLoglab && quantity >= remnants && 'inactive')}
                    onClick={() => debouncedHandleQuantity(quantity + 1)}
                >
                    <IconPlus />
                </button>
            </div>
            <div className="basket-card-counter__message">{remnants === 0 ? <span>Нет в наличии</span> : quantity >= remnants ? <span>В наличии {remnants}</span> : ''}</div>
        </div>
    );
}

export default Counter;
