import React, { useEffect, useLayoutEffect, useState } from 'react';
import './style.sass';
import Htag from '../components/core/Htag';
import Tabs from '../components/Tabs';
import SellerDetails from '../components/SellerDetails';
import TabControl from '../components/Tabs/TabControl';
import OrderInfo from '../components/OrderInfo';
import BuyerBankDetails from '../components/BuyerBankDetails';
import TypePvz from '../components/TypePvz';
import TypeCourier from '../components/TypeCourier';
import Additionally from '../components/Additionally';
import OrderList from '../components/OrderList';
import useMatch from '../hooks/useMatch';
import TypePickup from '../components/TypePickup';
import { useStore } from '../hooks/useStore';
import { observer } from 'mobx-react';
import 'mobx-react-lite/batchingForReactDom';
import { useGetOrder } from '../hooks/queries/useGetOrder';
import { useGetBasket } from '../hooks/queries/useGetBasket';
import { EDeliveryType } from '../utils/constants';

import { useCalculate } from '../hooks/queries/useCalculate';

import clsx from 'clsx';
import ModalCustom from '../components/core/ModalCustom';
import ChangeCart from '../components/СhangeСart';

import { useQueryClient } from '@tanstack/react-query';

import TabControlMobile from '../components/Tabs/TabControlMobile';
import TypeCourierLoglab from '../components/TypeCourierLoglab';
import { IBasketData } from '../types/Basket';
import MessagePriceDeliveryBlock from '../components/MessagePriceDeliveryBlock';

interface IVariables {
    dealerId: string;
    fias: string;
}

function PlacingAnOrder() {
    const { orderStore, basketStore, buyerStore, setFiasRegion, setDialerId, dialerId, fiasRegion, deliveryStore } = useStore();
    const isMobile = useMatch('(max-width: 767px)');
    const isTable = useMatch('(max-width: 991px)');
    const [isOpenChangeCart, setIsOpenChangeCart] = useState(false);

    const [variables, setVariables] = useState<IVariables | null>(null);

    const enabled = dialerId?.length !== 0 && fiasRegion?.length !== 0;

    const queryClient = useQueryClient();

    const useOrder = useGetOrder(orderStore);
    const useBasket = useGetBasket(basketStore);

    const useCalc = useCalculate();

    const enabledCalc = (deliveryCode: EDeliveryType) => {
        if (deliveryCode === EDeliveryType.COURIER) {
            return !!deliveryStore[EDeliveryType.COURIER].fields.house;
        }
        if (deliveryCode === EDeliveryType.COURIER_LOGLAB) {
            return !!deliveryStore[EDeliveryType.COURIER_LOGLAB].fields.house;
        }
        if (deliveryCode === EDeliveryType.PVZ) {
            return !!deliveryStore[EDeliveryType.PVZ].fields.pvzCode;
        }
        return false;
    };

    const { data: dataCalc, isError: isErrorCalc, isFetching: isFetchingCalc } = useCalc({
        variables: {
            ...orderStore.finalRequestCalc,
            ...variables,
            basket: basketStore.items,
        },
        enabled: enabledCalc(deliveryStore.deliveryCode),
    });

    const { data: order, isLoading: isLoadingOrder, error: errorOrder } = useOrder({
        variables,
        enabled,
    });

    const { data: basket, isLoading: isLoadingBasket, error: errorBasket, refetch: refetchBasket } = useBasket({
        variables,
        enabled,
    });

    const updateAllDataBasket = async () => {
        await refetchBasket();
    };

    const closeModalChangeCart = () => setIsOpenChangeCart(false);

    const openModalChangeCart = () => setIsOpenChangeCart(true);

    const deliveryTypes = order?.deliveryTypes;

    const TABS_STATIC = {
        [EDeliveryType.COURIER]: { message: '', position: 1 },
        [EDeliveryType.PVZ]: { message: '', position: 2 },
        [EDeliveryType.PICKUP]: { message: '', position: 3 },
        [EDeliveryType.COURIER_LOGLAB]: { message: `<div>Для заказа от 50 кг</div><div>Оптимально для продукции в бочках</div>`, position: 0 },
    };

    // const TABS = deliveryTypes
    //     ?.filter(item => item?.enabled)
    //     ?.map((item, id) => ({
    //         id,
    //         label: item.name,
    //         value: item.code,
    //         disabled: !item?.enabled,
    //         message: TABS_STATIC?.[item?.code]?.message ?? '',
    //         warningMessage: item?.warningMessage ?? '',
    //         position: TABS_STATIC?.[item?.code]?.position,
    //     }));

    const TABS = deliveryTypes
            ?.filter(item => item?.enabled)
            // Добавляем фильтрацию для скрытия PICKUP и COURIER_LOGLAB
            ?.filter(item => item?.code !== EDeliveryType.COURIER_LOGLAB)
            ?.map((item, id) => ({
                id,
                label: item.name,
                value: item.code,
                disabled: !item?.enabled,
                message: TABS_STATIC?.[item?.code]?.message ?? '',
                warningMessage: item?.warningMessage ?? '',
                position: TABS_STATIC?.[item?.code]?.position,
            }));

    const handleClickTab = (code: EDeliveryType) => {
        deliveryStore.setDeliveryCode(code);
        queryClient.cancelQueries({ queryKey: useCalc.getKey() }).catch(e => console.error(e));
    };

    useLayoutEffect(() => {
        const params = new URLSearchParams(window.location.search);
        const param = { dealerId: '', fias: '' };
        if (params.has('dealerId') && params.has('fias')) {
            const dealerId = params.get('dealerId') ?? '';
            const fias = params.get('fias') ?? '';
            setFiasRegion(fias);
            setDialerId(dealerId);
            param.dealerId = dealerId;
            param.fias = fias;
        }
        setVariables(param);
        return () => orderStore.setIsSend(false);
    }, []);

    const tabSort = TABS?.sort((a, b) => a.position - b.position);

    useEffect(() => {
        const deliveryCode = tabSort?.[0]?.value ?? EDeliveryType.PICKUP;
        deliveryStore.setDeliveryCode(deliveryCode);
        if (order) {
            buyerStore.load(order);
        }
    }, [order]);

    useEffect(() => {
        if (dataCalc) {
            deliveryStore.setCalculation(dataCalc);
        }
    }, [dataCalc]);

    if (isLoadingOrder && isLoadingBasket) {
        return <div className="placing-order__container placing-order__container--loading" />;
    }

    if ((basket as IBasketData)?.basket?.items?.length === 0) {
        return (
            <Htag as="h3" className="placing-order-empty-text">
                Корзина пуста
            </Htag>
        );
    }

    if (errorOrder || errorBasket) {
        return (
            <Htag as="h3" className="placing-order-empty-text">
                {/* @ts-ignore */}
                {errorOrder?.response?.data?.message || errorBasket?.response?.data?.message}
            </Htag>
        );
    }

    const messageTab = TABS?.find(item => item.value === deliveryStore.deliveryCode)?.message;
    const warningMessage = TABS?.find(item => item.value === deliveryStore.deliveryCode)?.warningMessage;

    return (
        <div className="placing-order">
            <Htag as="h1" className="page-title">
                Оформление заказа
            </Htag>
            <div className="page-grid">
                <div className={clsx('main', orderStore.isSends && 'blocked')}>
                    <div className="main__container">
                        {isMobile && <OrderList handleOpenModal={openModalChangeCart} isLoadingDeliveryPrice={isFetchingCalc} />}
                        {Array.isArray(tabSort) && tabSort.length > 0 && (
                            <div>
                                <Htag as="h2" className="buyer-details__title">
                                    Способ доставки
                                </Htag>
                                <Tabs>
                                    <div className="tabs-top-container">
                                        {isTable && <TabControlMobile tabItems={tabSort} handleClick={handleClickTab} activeTabCode={deliveryStore.deliveryCode} />}
                                        {!isTable && (
                                            <div>
                                                <TabControl
                                                    tabItems={tabSort}
                                                    // @ts-ignore
                                                    handleClick={handleClickTab}
                                                    activeTabCode={deliveryStore.deliveryCode}
                                                    className="placing-order__tabs"
                                                />
                                                {messageTab && messageTab?.length > 0 && (
                                                    <div className="tabs-top-container__message" dangerouslySetInnerHTML={{ __html: messageTab }} />
                                                )}
                                                {warningMessage && warningMessage?.length > 0 && <div className="tabs-top-container__message">{warningMessage}</div>}
                                            </div>
                                        )}
                                    </div>
                                    {deliveryStore.deliveryCode === EDeliveryType.COURIER && <TypeCourier />}
                                    {deliveryStore.deliveryCode === EDeliveryType.COURIER_LOGLAB && <TypeCourierLoglab />}
                                    {deliveryStore.deliveryCode === EDeliveryType.PVZ && <TypePvz />}
                                    {deliveryStore.deliveryCode === EDeliveryType.PICKUP && <TypePickup />}
                                    <MessagePriceDeliveryBlock key={deliveryStore.deliveryCode} isErrorCalc={isErrorCalc} isFetchingCalc={isFetchingCalc} />
                                </Tabs>
                            </div>
                        )}
                        <Additionally />
                        <BuyerBankDetails />
                        <SellerDetails />
                    </div>
                </div>
                <div className={clsx('sidebar', orderStore.isSends && 'blocked')}>
                    <OrderInfo isLoadingDeliveryPrice={isFetchingCalc} />
                    {!isMobile && <OrderList handleOpenModal={openModalChangeCart} isLoadingDeliveryPrice={isFetchingCalc} />}
                    <ModalCustom isOpen={isOpenChangeCart} handleClose={closeModalChangeCart} title="Состав заказа">
                        <ChangeCart handleCloseModal={closeModalChangeCart} updateAllDataBasket={updateAllDataBasket} />
                    </ModalCustom>
                </div>
            </div>
        </div>
    );
}

export default observer(PlacingAnOrder);
