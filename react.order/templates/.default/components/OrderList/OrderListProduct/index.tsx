import React from 'react';
import './style.sass';

import { UNIT_PRICE } from '../../../utils/constants';
import { priceToLocale } from '../../../utils/functions';
import LabelDiscount from '../../core/LabelDiscount';

interface IOrderListProduct {
    imgHref: string;
    name: string;
    description: string;
    quantity: number;
    unit: string;
    price: number;
    discountPrice: number;
    isDiscountPrice: boolean;
    discountPercent: number;
}

function OrderListProduct({ imgHref, name, description, quantity, unit, price, discountPrice, isDiscountPrice, discountPercent }: IOrderListProduct) {
    return (
        <div className="order-list-product">
            <div className="order-list-product-box">
                <div className="order-list-product-img">
                    <img src={imgHref} alt={name} />
                </div>
                <div className="order-list-product__container">
                    <div className="order-list-product__name">{name}</div>
                    <div className="order-list-product__desc">{description}</div>
                    <div className="order-list-product-bottom">
                        <div className="order-list-product-quantity">{`${quantity} ${unit}.`}</div>
                        {isDiscountPrice ? (
                            <div className="order-list-product-price-box">
                                <div className="order-list-product-price-container">
                                    <LabelDiscount discount={discountPercent} />
                                    <div className="order-list-product-price__discount">{priceToLocale(price)}</div>
                                </div>

                                <div className="order-list-product-price__old">{priceToLocale(discountPrice)}</div>
                            </div>
                        ) : (
                            <div className="order-list-product-price">{priceToLocale(price)}</div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
export default OrderListProduct;
