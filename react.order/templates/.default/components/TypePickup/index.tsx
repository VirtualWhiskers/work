import React from 'react';
import SellerDetailsField from '../SellerDetails/SellerDetailsField';
import { observer } from 'mobx-react';
import { useStore } from '../../hooks/useStore';

import MapPickup from './MapPickup';

import cn from './style.module.sass';
import LinkDelivery from '../core/LinkDelivery';
import MessageInfo from '../core/MessageInfo';

function TypePickup() {
    const { orderStore, deliveryStore } = useStore();
    const pickup = orderStore.data?.deliveryTypes?.find(item => item.code === deliveryStore.fields.deliveryCode);
    const pickupNotice = `
        <b>Внимание!</b><br>
        Для самовывоза необходимо не позднее чем за 1 час до приезда позвонить
        по основному номеру горячей линии и сообщить о готовности к самовывозу
        с указанием № Заказа, даты и времени самовывоза`;

    if (pickup) {
        console.debug("pickup", pickup);
    }

    return (
        <div className={cn.container}>
            <LinkDelivery />
            {orderStore.data?.dealer.id === 2180 && <MessageInfo message={pickupNotice} />}
            <SellerDetailsField label="Адрес пункта самовывоза:" value={pickup?.address ?? ''} />
            <SellerDetailsField label="Время работы склада:" value="9:00 – 18:00, будние дни" />
            {orderStore.data?.dealer.id === 2180 && <MapPickup />}
        </div>
    );
}
export default observer(TypePickup);
