import React, { useEffect, useState, useRef } from 'react';

import './style.sass';
import Button from '../core/Button';
import { useStore } from '../../hooks/useStore';
import { observer } from 'mobx-react';
import { numWord, priceToLocale } from '../../utils/functions';
import { IBasket, IBasketItem, IDiscountProgramData, IPacking } from '../../types/Basket';
import Card from './Card';
import CardMobile from './CardMobile';
import useMatch from '../../hooks/useMatch';
import { useMutation } from '@tanstack/react-query';
import axios from 'axios';
import Preloader from '../core/Icons/Preloader';
import clsx from 'clsx';
import { EDeliveryType } from '../../utils/constants';
import MessageAlert from './MessageAlert';
import MessageWeightInfo from './MessageWeightInfo';
import MessageLIkardInfo from './MessageLIkardInfo';
import BasketStore from '../../domain/basketStore';

type TChangeCart = {
    handleCloseModal: () => void;
    updateAllDataBasket: () => void;
};

interface IBasketRequestItem {
    productId: number;
    quantity: number;
}

interface IBasketTemp extends IBasket {
    discountProgramData: IDiscountProgramData;
}

function ChangeCart({ handleCloseModal, updateAllDataBasket }: TChangeCart) {
    const isMobile = useMatch('(max-width: 767px)');
    const { basketStore, dialerId, fiasRegion, deliveryStore, orderStore } = useStore();
    const isLoglab: boolean = orderStore?.data?.dealer.id === 2180;

    const isEnableProgramLoyalty = true;
    const [isLoading, setIsLoading] = useState(false);
    const [isBlocked, setIsBlocked] = useState(false);
    const requestIdRef = useRef(0);

    const [basketTemp, setBasketTemp] = useState<BasketStore | null>(() => basketStore);
    const modificationItemsToRequest = (item: IBasketItem) => {
        return {
            productId: item.productId,
            quantity: item.quantity,
        };
    };

    const countString = `${basketTemp?.items?.length ?? 0} ${numWord(basketTemp?.items?.length ?? 0, ['позиция', 'позиции', 'позиций'])}:`;

    const weightInGrams = basketTemp?.weightInGrams ?? 0;

    const mutationCalculate = useMutation((data: unknown) => axios.put(`/api/basket/${dialerId}/${fiasRegion}/calculate`, data), {
        onError: error => {
            console.log(error);
            setIsLoading(false);
        },
    });

    const mutation = useMutation((data: unknown) => axios.put(`/api/basket/${dialerId}/${fiasRegion}/update`, data), {
        onSuccess: async (data, variables: unknown) => {
            // @ts-ignore
            const isEmpty = variables?.items?.length === 0;

            setIsLoading(false);
            if (isEmpty) {
                window.location.href = '/personal/cart/';
                return;
            }
            handleCloseModal();
            await updateAllDataBasket();
        },
        onError: error => {
            console.log(error);
            setIsLoading(false);
        },
    });

    const mutationRemoveProduct = useMutation((data: { items: IBasketRequestItem[] }) => axios.put(`/api/basket/${dialerId}/${fiasRegion}/calculate`, data), {
        onSuccess: data => {
            setBasketTemp({ ...data.data.basket, discountProgramData: data.data?.discountProgramData });
        },
        onError: error => {
            console.log(error);
        },
        onSettled: () => {
            setIsBlocked(false);
        },
    });

    const quantityUpdate = (productId: number, quantity: number) => {
        const requestId = ++requestIdRef.current;

        const prev = basketTemp;
        if (!prev) return;

        const updatedItems: IBasketItem[] = (prev.items as IBasketItem[]).map(item => item.productId === productId ? { ...item, quantity } : item);

        setBasketTemp({ ...prev, items: updatedItems } as unknown as BasketStore);

        const requestItems: IBasketRequestItem[] = updatedItems.map(item => ({
            productId: item.productId,
            quantity: item.quantity,
        }));

        mutationCalculate.mutate(
            { items: requestItems },
            {
                onSuccess: data => {
                    if (requestId !== requestIdRef.current) return;
                    setBasketTemp({ ...data.data.basket, discountProgramData: data.data?.discountProgramData });
                    setIsLoading(false);
                },
            },
        );
    };

    const handleQuantity = (productId: number) => (quantity: number) => {
        const prev = basketTemp?.items?.find(item => item.productId === productId);
        const stock = prev?.stock ?? 1;

        // Если quantity не является числом и предыдущий объект есть
        if (Number.isNaN(quantity) && prev) {
            quantityUpdate(productId, stock);
            return;
        }

        // Если quantity меньше или равно 1, обновляем на 1
        if (!Number.isNaN(quantity) && quantity <= 1) {
            quantityUpdate(productId, 1);
            return;
        }

        // Если quantity больше stock, но мы в режиме предзаказа, просто обновляем quantity
        if (!Number.isNaN(quantity) && prev) {
            if (quantity >= stock && isLoglab) {
                quantityUpdate(productId, quantity);
                return;
            }

            // Если quantity больше или равно stock и не в режиме предзаказа, обновляем до stock
            if (quantity >= stock && !isLoglab) {
                quantityUpdate(productId, stock);
                return;
            }
        }

        // В остальных случаях обновляем quantity
        quantityUpdate(productId, quantity);
    };

    const handleRemoveProduct = (productId: number) => {
        setIsBlocked(true);

        const remainingItems = basketTemp?.items?.filter(product => product?.productId !== productId) ?? [];
        const items = remainingItems.map(modificationItemsToRequest);

        mutationRemoveProduct.mutate({ items });
    };

    const handleApply = () => {
        const items = (basketTemp?.items as IBasketItem[])?.map(modificationItemsToRequest);
        mutation.mutate({ items });
        setIsLoading(true);
    };

    useEffect(() => {
        return () => {
            setBasketTemp(null);
        };
    }, []);

    const totalWeigh = `${(weightInGrams / 1000).toFixed(2)} кг`;

    const maxWeightPoint = parseFloat(deliveryStore[EDeliveryType.PVZ]?.fields?.maxWeight);

    const getMaxWeight = (maxWeight: number): number => {
        if (isNaN(maxWeight)) {
            return 0;
        }
        if (maxWeight === 0) {
            return 2000;
        }
        return maxWeight;
    };

    const isErrorMaxWeight =
        deliveryStore.deliveryCode === EDeliveryType.PVZ && deliveryStore[EDeliveryType.PVZ].fields?.pvzCode?.length > 0 && weightInGrams / 1000 > getMaxWeight(maxWeightPoint);

    const isDiscountPrice =
        // @ts-ignore
        basketTemp?.totalSum > basketTemp?.totalSumWithDiscount;

    const discountProgramData = basketTemp?.discountProgramData;

    const addWeightInKg = discountProgramData?.howToGetHigherDiscountPercent?.needAddWeightInGrams
        ? (discountProgramData?.howToGetHigherDiscountPercent?.needAddWeightInGrams / 1000).toFixed(0)
        : '0';

    const getPacking = (obj: IPacking) => {
        return obj?.unitCapacity && obj?.amountUnits ? `${obj?.unitCapacity}. / ${obj?.amountUnits} шт.` : '';
    };

    // const isEmptyElementBasket = basketTemp?.items?.some(item => item?.quantity > item?.stock);
    const isEmptyElementBasket = basketTemp?.items?.some(item => !isLoglab && item?.quantity > item?.stock);

    const handleReset = () => {
        mutation.mutate({ items: [] });
        setIsLoading(true);
    };

    return (
            <div className={clsx('change-cart', (isLoading || isBlocked) && 'blocked')}>
            <div className={clsx('change-cart__grid')}>
                {(basketTemp?.items as IBasketItem[])?.map(item => {
                    const isNotAvailable = item?.quantity > item?.stock;
                    const isDiscountPrice = item?.discountPercent > 0;
                    if (isMobile)
                        return (
                            <CardMobile
                                key={item?.productId}
                                name={item?.productName ?? ''}
                                quantity={item?.quantity}
                                price={item?.price}
                                imgHref={item?.previewPicturePath}
                                discountPrice={item?.discountPrice}
                                remnants={item?.stock ?? 1}
                                handleQuantity={handleQuantity(item.productId)}
                                handleRemoveProduct={() => handleRemoveProduct(item?.productId)}
                                packing={getPacking(item?.packing)}
                                sumPrice={item?.sumWithDiscount ?? 0}
                                isDiscountPrice={isDiscountPrice}
                                isNotAvailable={isNotAvailable}
                                isLoglab={isLoglab}
                                discountPercent={item?.discountPercent ?? 0}
                            />
                        );

                    if (!isMobile)
                        return (
                            <Card
                                key={item?.productId}
                                name={item?.productName ?? ''}
                                quantity={item?.quantity}
                                price={item?.price}
                                imgHref={item?.previewPicturePath}
                                discountPrice={item?.discountPrice}
                                remnants={item?.stock ?? 1}
                                handleQuantity={handleQuantity(item.productId)}
                                handleRemoveProduct={() => handleRemoveProduct(item?.productId)}
                                packing={getPacking(item?.packing)}
                                sumPrice={item?.sumWithDiscount ?? 0}
                                isDiscountPrice={isDiscountPrice}
                                isLoglab={isLoglab}
                                discountPercent={item?.discountPercent ?? 0}
                            />
                        );
                })}
            </div>
            {basketTemp && basketTemp?.items?.length > 0 && (
                <>
                    <div className="change-cart-total__box">
                        <div className="change-cart-total">
                            <span className="change-cart-total__count">{countString}</span>
                            <span className="change-cart-total__weight">{totalWeigh}</span>
                        </div>
                        {isDiscountPrice ? (
                            <div className="change-cart-total change-cart-total--right">
                                <div className="change-cart-total__sum-container">
                                    {/*{discountProgramData?.appliedDiscountPercent &&*/}
                                    {/*    ['loyaltyProgram', 'licard'].includes(discountProgramData?.appliedDiscountProgram) &&*/}
                                    {/*    discountProgramData.appliedDiscountPercent > 0 && (*/}
                                    {/*        <div className="change-cart-label">{`-${discountProgramData?.appliedDiscountPercent} %`}</div>*/}
                                    {/*    )}*/}
                                    <div className="change-cart-total__sum change-cart-total__sum--old">{priceToLocale(basketTemp?.totalSum ?? 0)}</div>
                                </div>
                                <div className="change-cart-total__sum change-cart-total__sum--right">{priceToLocale(basketTemp?.totalSumWithDiscount ?? 0)}</div>
                            </div>
                        ) : (
                            <div className="change-cart-total__sum">{priceToLocale(basketTemp?.totalSum ?? 0)}</div>
                        )}
                    </div>
                    <div className="change-cart-bottom">
                        {isEnableProgramLoyalty && (
                            <>
                                {['loyaltyProgram', 'other'].includes(String(discountProgramData?.appliedDiscountProgram)) && isLoglab && (
                                    <MessageWeightInfo
                                        currentDiscount={discountProgramData?.appliedDiscountPercent ?? 0}
                                        nextDiscount={discountProgramData?.howToGetHigherDiscountPercent?.discountPercent ?? 0}
                                        addWeightInKg={addWeightInKg}
                                        isMaxDiscount={!Boolean(discountProgramData?.howToGetHigherDiscountPercent?.discountPercent)}
                                    />
                                )}
                                {discountProgramData?.appliedDiscountProgram === 'licard' && isLoglab && (
                                    <MessageLIkardInfo
                                        currentDiscount={discountProgramData?.appliedDiscountPercent ?? 0}
                                        nextDiscount={discountProgramData?.howToGetHigherDiscountPercent?.discountPercent ?? 0}
                                        addWeightInKg={addWeightInKg}
                                        isMaxDiscount={!Boolean(discountProgramData?.howToGetHigherDiscountPercent?.discountPercent)}
                                    />
                                )}
                            </>
                        )}
                        <div className="change-cart__box">
                            <Button as="button" className="change-cart__btn" onClick={handleApply} disabled={isLoading || isErrorMaxWeight || isEmptyElementBasket}>
                                <span>Применить изменения</span>
                                {isLoading && <Preloader />}
                            </Button>
                            <Button as="a" href="/catalog/" className="change-cart__btn change-cart__btn--outline">
                                Добавить товары
                            </Button>
                            {isLoglab && basketTemp.items.some(item => item?.quantity === 0 || item?.quantity > item?.stock) && (
                                <div className="change-cart__message" key="unique-key">
                                    <span>Часть товаров доступна только по&nbsp;предзаказу</span>
                                </div>
                            )}
                        </div>
                        <button type="button" className="change-cart__reset-btn" onClick={handleReset}>
                            Обнулить заказ
                        </button>
                        {isErrorMaxWeight && (
                            <MessageAlert text="Превышен максимальный вес в&nbsp;корзине для данного пункта выдачи. Чтобы применить изменения необходимо уменьшить размер заказа." />
                        )}
                    </div>
                </>
            )}
            {basketTemp?.items?.length === 0 && (
                <>
                    <div className="change-cart-empty__box">
                        <span className="change-cart-total__count" style={{ fontWeight: 600, fontSize: '20px' }}>
                            Ваша корзина пуста
                        </span>
                    </div>
                    <div className="change-cart__box">
                        <Button as="a" href="/catalog/" className="change-cart__btn">
                            Перейти в каталог
                        </Button>
                    </div>
                </>
            )}
        </div>
    );
}

export default observer(ChangeCart);
