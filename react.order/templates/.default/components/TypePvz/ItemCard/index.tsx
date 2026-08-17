import React from 'react';
import clsx from 'clsx';

import './style.sass';

interface IItemCard {
    name: string;
    address: string;
    workingHours: string;
    selected?: boolean;
}

function ItemCard({ name, address, workingHours, selected }: IItemCard) {
    return (
        <div
            className="map-item-card"
            style={{
                pointerEvents: !selected ? 'auto' : 'none',
                cursor: 'pointer',
            }}
        >
            <div className="map-item-card__name">{name}</div>
            <div
                className={clsx(
                    'map-item-card__address',
                    selected && 'selected'
                )}
            >
                {address}
            </div>
            <div className="map-item-card__workingHours" dangerouslySetInnerHTML={{__html: workingHours}} />
        </div>
    );
}
export default ItemCard;
