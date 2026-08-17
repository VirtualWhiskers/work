import React, {memo} from 'react';

import cn from './style.module.sass';

type TRowItem = {
    name: string;
    value: string;
}

function RowItem({name, value}: TRowItem) {
    return (
        <div className={cn.row}>
            <span className={cn.rowName}>{name}</span>
            <span className={cn.rowValue}>{value}</span>
        </div>
    );
}


export default memo(RowItem);
