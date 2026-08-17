import React, { ChangeEvent } from 'react';
import Htag from '../core/Htag';
import { TextArea } from '../core/TextArea';

import './style.sass';
import { useStore } from '../../hooks/useStore';
import { observer } from 'mobx-react';

function Additionally() {
    const { orderStore } = useStore();
    const symbolFilter = (str: string) => str.replace(/[^A-Za-zА-Яа-яё0-9.,/\s]/g, '');
    return (
        <div className="additionally">
            <Htag as="h2" className="additionally__title">
                Дополнительно
            </Htag>
            <TextArea
                id="comment"
                label="Комментарий к заказу или адресу доставки"
                rows="1"
                value={orderStore.comment}
                onChangeHandler={(e: ChangeEvent<HTMLTextAreaElement>) => orderStore.setComment(symbolFilter(e.target.value))}
            />
        </div>
    );
}
export default observer(Additionally);
