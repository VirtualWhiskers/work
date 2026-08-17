import React from 'react';
import { observer } from 'mobx-react';
import { useStore } from '../../hooks/useStore';
import { EDeliveryCompanyCode, EDeliveryType } from '../../utils/constants';
import MessageInfoNew from '../СhangeСart/MessageInfo';
import MessagePriceDeliveryCourier from '../core/MessagePriceDeliveryCourier';
import Preloader from '../core/Icons/Preloader';
import MessagePriceDelivery from '../core/MessagePriceDelivery';
import cn from './style.module.sass';
import clsx from 'clsx';

type TMessagePriceDeliveryBlock = {
    isFetchingCalc: boolean;
    isErrorCalc: boolean;
};

function MessagePriceDeliveryBlock({ isFetchingCalc, isErrorCalc }: TMessagePriceDeliveryBlock) {
    const { deliveryStore, basketStore } = useStore();

    const message = 'Стоимость доставки будет рассчитана менеджером интернет-магазина после оформления заказа.';
    const messagePreOrder = 'Стоимость доставки будет рассчитана менеджером интернет-магазина после оформления предзаказа';

    if (isFetchingCalc) {
        return (
            <div className={cn.message} style={{ margin: '0 auto' }}>
                <Preloader />
            </div>
        );
    }

    if (isErrorCalc || deliveryStore?.calculation?.needManagerForCalculateDelivery) {
        return <MessageInfoNew text={basketStore.isPreorder ? messagePreOrder : message} className={clsx(cn.messageInfo, cn.message)} />;
    }

    const isCourier = [EDeliveryType.COURIER, EDeliveryType.COURIER_LOGLAB].includes(deliveryStore.fields.deliveryCode as EDeliveryType);

    if (deliveryStore?.calculation && !deliveryStore?.calculation?.needManagerForCalculateDelivery && isCourier) {
        return (
            <MessagePriceDeliveryCourier
                className={cn.messageCourier}
                priceDelivery={deliveryStore?.calculation?.priceDelivery ?? 0}
                dateMin={deliveryStore?.calculation?.deliveryData?.logLabTariffData?.deliveryPeriodMin}
                dateMax={deliveryStore?.calculation?.deliveryData?.logLabTariffData?.deliveryPeriodMax}
                companyCode={deliveryStore.deliveryCode === EDeliveryType.COURIER ? EDeliveryCompanyCode.SDEK : EDeliveryCompanyCode.LOGLAB}
            />
        );
    }

    if (deliveryStore?.calculation && !deliveryStore?.calculation?.needManagerForCalculateDelivery && !isCourier) {
        return (
            <MessagePriceDelivery
                className={cn.message}
                priceDelivery={deliveryStore?.calculation?.priceDelivery ?? 0}
                dateDelivery={deliveryStore?.calculation?.expectedDeliveryDate}
            />
        );
    }

    return <>{null}</>;
}

export default observer(MessagePriceDeliveryBlock);
