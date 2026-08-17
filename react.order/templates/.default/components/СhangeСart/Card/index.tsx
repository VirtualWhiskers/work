import React from 'react';

import './style.sass';

import { priceToLocale } from '../../../utils/functions';
import Counter from '../Counter';
import IconCloseCard from '../../core/Icons/IconCloseCard';
import clsx from 'clsx';
import LabelDiscount from '../../core/LabelDiscount';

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
    isLoglab?: boolean;
    discountPercent: number;
};

function Card({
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
    isLoglab,
    discountPercent,
}: TCard) {
    return (
        <div className="basket-card">
            <div className={clsx('basket-card__box')}>
                <div className="basket-card-img__space">
                    <img src={imgHref} height={34} width={34} className="basket-card-img" alt={name} />
                </div>
                <div className="basket-card__name-box">
                    <div className="basket-card__name">{name}</div>
                    <div className="basket-card__size  basket-card__size--mobile">{packing}</div>
                    {(remnants === 0 || quantity > remnants) && (
                        <div className="basket-card__preorder">
                            <span>Предзаказ</span>
                        </div>
                    )}
                </div>
            </div>
            <div className="basket-card__size basket-card__size--desc">{packing}</div>
            <div className="basket-card-container">
                {isDiscountPrice ? (
                    <>
                        <div className="basket-card-container-box">
                            <LabelDiscount discount={discountPercent} />
                            <div className="basket-card-container__old">{priceToLocale(price)}</div>
                        </div>
                        <div className="basket-card-container__current">{priceToLocale(discountPrice)}</div>
                    </>
                ) : (
                    <div className="basket-card-container__one">{priceToLocale(price)}</div>
                )}
            </div>
            <Counter remnants={remnants} quantity={quantity} handleChangeQuantity={handleQuantity} isLoglab={isLoglab} />
            <div className="basket-card-price">
                <div className="basket-card-price__sum">{priceToLocale(sumPrice)}</div>
            </div>
            <button type="button" className="basket-card-close" onClick={handleRemoveProduct}>
                <IconCloseCard />
            </button>
        </div>
    );
}

export default Card;
