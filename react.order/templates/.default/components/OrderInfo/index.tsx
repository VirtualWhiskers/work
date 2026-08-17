import React, { useEffect, useRef, useState } from 'react';
import './style.sass';
import Htag from '../core/Htag';
import { numWordProductToString, priceToLocale } from '../../utils/functions';
import { useStore } from '../../hooks/useStore';
import { observer } from 'mobx-react';
import 'mobx-react-lite/batchingForReactDom';
import { useMutation } from '@tanstack/react-query';
import axios from 'axios';
import useMatch from '../../hooks/useMatch';
// import LabelDiscount from '../core/LabelDiscount';

interface IOrderInfo {
    isLoadingDeliveryPrice?: boolean;
}

function OrderInfo({ isLoadingDeliveryPrice }: IOrderInfo) {
    const isMobile = useMatch('(max-width: 767px)');
    const [isShowSticky, setIsShowSticky] = useState(true);
    // const [errorMessage, setErrorMessage] = useState('');

    const { orderStore, deliveryStore, basketStore, fiasRegion, dialerId } = useStore();

    const totalSumRef = useRef<HTMLDivElement>(null);

    const observeTotalSumMobile = () => {
        const observerTotalSum = new IntersectionObserver(
            ([e]) => {
                setIsShowSticky(e.intersectionRatio < 0.1);
            },
            { threshold: [0.1] }
        );

        if (totalSumRef.current) observerTotalSum.observe(totalSumRef.current);
    };

    useEffect(() => {
        observeTotalSumMobile();
    }, [totalSumRef?.current]);

    const mutation = useMutation(
        async (formData: FormData) => {
            orderStore.setIsSend(true);
            return await axios.post(`/api/saleorder/${dialerId}/${fiasRegion}`, formData);
        },
        {
            onSuccess: data => {
                const orderId = data?.data?.orderId;
                if (orderId) {
                    window.location.href = `/personal/order/make/?ORDER_ID=LLK_${String(orderId)}`;
                }
            },
            onError: () => {
                orderStore.setIsSend(false);
            },
        }
    );

    const deliveryPrice = deliveryStore?.calculation?.priceDelivery ?? 0;

    const deliveryTypeErrorMessage = orderStore.data?.deliveryTypes?.find(type => type?.code === deliveryStore.deliveryCode)?.warningMessage ?? '';

    // const isDiscount = basketStore?.totalSum > basketStore?.totalSumWithDiscount;

    const summ = (basketStore?.totalSumWithDiscount + deliveryPrice).toFixed(2);

    const isBlockedBtnSend = deliveryTypeErrorMessage?.length > 0 || mutation.isLoading || isLoadingDeliveryPrice || mutation.isSuccess;
    const apiErrorMessage = (mutation.error as any)?.response?.data?.message;
    const orderErrorMessage = apiErrorMessage || 'Произошла ошибка, обратитесь к поддержке';

    return (
        <>
            <div className="order-info" ref={totalSumRef}>
                <Htag as="h3" className="order-info__title">
                    Информация о заказе
                </Htag>
                <div className="order-info-box">
                    <div className="order-info-row">
                        <span className="order-info-row-label">Вес заказа</span>
                        <span className="order-info-row-value">{`${(basketStore.weightInGrams / 1000).toFixed(2)} кг`}</span>
                    </div>
                    <div className="order-info-row">
                        <span className="order-info-row-label">Товары на сумму</span>
                        <span className="order-info-row-value">{priceToLocale(basketStore.totalSum)}</span>
                    </div>
                    <div className="order-info-row">
                        <span className="order-info-row-label-box">
                            <span className="order-info-row-label">Скидка</span>
                            {/*{isDiscount && <LabelDiscount discount={basketStore.discountPercent} />}*/}
                        </span>
                        <span className="order-info-row-value order-info-row-value__red">
                            {`${basketStore?.discountSum > 0 ? '-' : ''}${priceToLocale(basketStore?.discountSum)}`}
                        </span>
                    </div>
                    <div className="order-info-row">
                        <span className="order-info-row-label">Доставка</span>
                        <span className="order-info-row-value">{priceToLocale(deliveryPrice) ?? '_'}</span>
                    </div>
                </div>
                <div className="order-info-row">
                    <span className="order-info-row-label order-info-row-label__total">Итого:</span>
                    <span className="order-info-row-value order-info-row-value__total">{priceToLocale(summ)}</span>
                </div>
                <button
                    type="submit"
                    className="order-info-confirm-order"
                    // @ts-ignore
                    onClick={() => orderStore.handleOrderClick(mutation.mutate)}
                    disabled={isBlockedBtnSend}
                >
                    {basketStore.isPreorder ? 'Подтвердить предзаказ' : 'Подтвердить заказ'}
                </button>
                {mutation?.isError && (
                    <div className="order-info__error">
                        {orderErrorMessage}
                    </div>
                )}
            </div>
            {isMobile && isShowSticky && (
                <div className="order-info-sticky">
                    <div className="order-info-sticky__box">
                        <div className="order-info-sticky__text">{numWordProductToString(basketStore.items.length)}</div>
                        <div className="order-info-sticky__price">{priceToLocale(summ)}</div>
                    </div>
                    <button
                        type="button"
                        className={`order-info-confirm-order ${basketStore.isPreorder ? 'order-info-confirm-order--preorder-sticky' : 'order-info-confirm-order--sticky'}`}
                        // @ts-ignore
                        onClick={() =>
                            // @ts-ignore
                            orderStore.handleOrderClick(mutation.mutate)
                        }
                        disabled={isBlockedBtnSend}
                    >
                        {basketStore.isPreorder ? 'Подтвердить предзаказ' : 'Подтвердить заказ'}
                    </button>
                </div>
            )}
        </>
    );
}

export default observer(OrderInfo);
