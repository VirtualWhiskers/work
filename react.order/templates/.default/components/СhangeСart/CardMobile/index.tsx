import React from 'react';

import './style.sass';

import { priceToLocale } from '../../../utils/functions';
import Counter from '../Counter';
import IconCloseCard from '../../core/Icons/IconCloseCard';
import clsx from 'clsx';
import LabelDiscount from '../../core/LabelDiscount';

function IconCloseCardNotAvailable() {
    return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M7.5 7.5L16.5 16.5" stroke="currentColor" strokeWidth="2" />
            <path d="M16.5 7.5L7.5 16.5" stroke="currentColor" strokeWidth="2" />
        </svg>
    );
}

type TCard = {
    imgHref: string;
    name: string;
    quantity: number;
    price: number;
    discountPrice: number;
    remnants: number;
    handleQuantity: (quantity: number) => void;
    handleRemoveProduct: () => void;
    packing: string;
    sumPrice: number;
    isDiscountPrice: boolean;
    isNotAvailable?: boolean;
    isLoglab?: boolean;
    discountPercent: number;
};

function CardMobile({
    imgHref,
    name,
    quantity,
    price,
    discountPrice,
    remnants,
    handleQuantity,
    handleRemoveProduct,
    packing,
    sumPrice,
    isDiscountPrice,
    isNotAvailable,
    isLoglab,
    discountPercent,
}: TCard) {
    return (
        <div className={clsx('basket-card-m')}>
            <div className="basket-card-m__container">
                {(remnants === 0 || quantity > remnants) && (
                    <div className="basket-card__preorder">
                        <span>Предзаказ</span>
                    </div>
                )}
                <div className="basket-card-m__box">
                    <div className="basket-card-m-img__space">
                        <img src={imgHref} height={34} width={34} alt={name} className="basket-card-m-img" />
                    </div>
                    <div className="basket-card-m__content">
                        <div className="basket-card-m__name">{name}</div>
                        <div className="basket-card-m-info">
                            <span className="basket-card-m-info__size">{packing}</span>
                            <div className="basket-card-m-price__box">
                                {isDiscountPrice ? (
                                    <>
                                        <div className="basket-card-m-price-container">
                                            <LabelDiscount discount={discountPercent} />
                                            <div className="basket-card-m-price__old">{priceToLocale(price)}</div>
                                        </div>
                                        <div className="basket-card-m-price__current">{priceToLocale(discountPrice)}</div>
                                    </>
                                ) : (
                                    <div className="basket-card-m-price__one">{priceToLocale(price)}</div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
                <div className="basket-card-m-control">
                    <Counter remnants={remnants} quantity={quantity} handleChangeQuantity={handleQuantity} isLoglab={isLoglab} />
                    <div className="basket-card-m-price__sum">{priceToLocale(sumPrice)}</div>
                </div>
            </div>
            <button type="button" className="basket-card-m-close" onClick={handleRemoveProduct}>
                {isNotAvailable && !isLoglab ? <IconCloseCardNotAvailable /> : <IconCloseCard />}
            </button>
        </div>
    );
}

export default CardMobile;
