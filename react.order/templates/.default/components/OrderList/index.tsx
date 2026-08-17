import React, { useState } from 'react';
import './style.sass';
import Htag from '../core/Htag';
import OrderListSalesman from './OrderListSalesman';
import OrderListProduct from './OrderListProduct';
import RollableBlock from '../core/RollableBlock';
import useMatch from '../../hooks/useMatch';
import useScrollLock from '../../hooks/useScrollLock';
import { observer } from 'mobx-react';
import { useStore } from '../../hooks/useStore';
import { numWordProductToString } from '../../utils/functions';
import { IBasketItem, IPacking } from '../../types/Basket';
import ModalCustom from '../core/ModalCustom';

type TOrderList = {
    handleOpenModal: () => void;
    isLoadingDeliveryPrice: boolean;
};

function OrderList({ handleOpenModal, isLoadingDeliveryPrice }: TOrderList) {
    const { orderStore, basketStore } = useStore();
    const isMobile = useMatch('(max-width: 767px)');
    const [isShow, setIsShow] = useState(false);
    const { disableScroll, enableScroll } = useScrollLock();
    const showList = () => {
        setIsShow(true);
        disableScroll();
    };

    const hideList = () => {
        setIsShow(false);
        enableScroll();
    };

    const NUMBER_CARD = 3;
    const POSITION = NUMBER_CARD - 1;

    const part1 = basketStore?.items.slice(0, POSITION);
    const part2 = basketStore?.items.slice(POSITION);

    const getPacking = (obj: IPacking) => {
        return obj?.unitCapacity && obj?.amountUnits ? `${obj?.unitCapacity}. / ${obj?.amountUnits} шт.` : '';
    };

    return (
        <>
            <div className="order-list">
                <div className="order-list__title-wrap">
                    <Htag as="h3" className="order-list__title">
                        Состав заказа
                    </Htag>
                    <button className="order-list__title-btn" type="button" onClick={showList}>
                        {numWordProductToString(basketStore.items.length)}
                    </button>
                </div>
                <OrderListSalesman label="Продавец" name={orderStore?.data?.dealer?.name ?? ''} phone={orderStore?.data?.dealer?.phone ?? ''} />
                <button
                    className="order-list__title-btn"
                    type="button"
                    onClick={handleOpenModal}
                    style={{
                        pointerEvents: isLoadingDeliveryPrice ? 'none' : 'auto',
                    }}
                >
                    Изменить состав заказа
                </button>
                {!isMobile && basketStore?.items.length > 0 && (
                    <div style={{ display: 'flex', flexFlow: 'column', width: '100%' }}>
                        <div className="order-list-grid">
                            {part1?.map(item => (
                                <OrderListProduct
                                    key={item?.productId}
                                    name={item?.productName ?? ''}
                                    description={getPacking(item?.packing)}
                                    quantity={item?.quantity}
                                    unit="шт"
                                    price={item?.sum}
                                    imgHref={item?.previewPicturePath}
                                    discountPrice={item?.sumWithDiscount}
                                    isDiscountPrice={item?.sum > item?.sumWithDiscount}
                                    discountPercent={item?.discountPercent ?? 0}
                                />
                            ))}
                            {!part2?.length && (
                                <button
                                    className="order-list__title-btn order-list__title-btn--change-desc"
                                    type="button"
                                    onClick={handleOpenModal}
                                    style={{
                                        pointerEvents: isLoadingDeliveryPrice ? 'none' : 'auto',
                                    }}
                                >
                                    Изменить состав заказа
                                </button>
                            )}
                            {part2?.length > 0 && (
                                <RollableBlock
                                    titleOpen={`Еще ${numWordProductToString(part2?.length)}`}
                                    titleClose="Свернуть"
                                    className="order-list-rollable"
                                    otherElement={
                                        <button
                                            className="order-list__title-btn order-list__title-btn--change"
                                            type="button"
                                            onClick={handleOpenModal}
                                            style={{
                                                pointerEvents: isLoadingDeliveryPrice ? 'none' : 'auto',
                                            }}
                                        >
                                            Изменить состав заказа
                                        </button>
                                    }
                                >
                                    {part2?.map(item => (
                                        <OrderListProduct
                                            key={item?.productId}
                                            name={item?.productName ?? ''}
                                            description={getPacking(item?.packing)}
                                            quantity={item?.quantity}
                                            unit="шт"
                                            price={item?.sum}
                                            imgHref={item?.previewPicturePath}
                                            discountPrice={item?.sumWithDiscount}
                                            isDiscountPrice={item?.sum > item?.sumWithDiscount}
                                            discountPercent={item?.discountPercent ?? 0}
                                        />
                                    ))}
                                </RollableBlock>
                            )}
                        </div>
                    </div>
                )}
            </div>
            {isMobile && basketStore?.items?.length > 0 && (
                <ModalCustom handleClose={hideList} title="Состав заказа" isOpen={isShow && isMobile}>
                    <div className="order-list-grid">
                        {(basketStore?.items as IBasketItem[])?.map(item => (
                            <OrderListProduct
                                key={item?.productId}
                                name={item?.productName ?? ''}
                                description={getPacking(item?.packing)}
                                quantity={item?.quantity}
                                unit="шт"
                                price={item?.sum}
                                imgHref={item?.previewPicturePath}
                                discountPrice={item?.sumWithDiscount}
                                isDiscountPrice={item?.sum > item?.sumWithDiscount}
                                discountPercent={item?.discountPercent ?? 0}
                            />
                        ))}
                    </div>
                </ModalCustom>
            )}
        </>
    );
}
export default observer(OrderList);
