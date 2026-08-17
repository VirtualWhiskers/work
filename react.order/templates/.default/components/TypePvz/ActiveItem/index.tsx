import React from 'react';
import clsx from 'clsx';

import './style.sass';
import IconBox from '../../core/Icons/IconBox';
import IconClock from '../../core/Icons/IconClock';

interface IActiveItem {
    name: string;
    address: string;
    workingHours: string;
    weight?: string;
    reset?: () => void;
}

function IClose() {
    return (
        <svg
            width="40"
            height="40"
            viewBox="0 0 40 40"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
        >
            <path d="M14 14L26 26" stroke="currentColor" strokeWidth="2" />
            <path d="M26 14L14 26" stroke="currentColor" strokeWidth="2" />
        </svg>
    );
}

function ActiveItem({
    name,
    address,
    workingHours,
    weight = '0',
    reset,
}: IActiveItem) {
    const maxWeight = parseInt(weight);
    return (
        <div className="map-item-active">
            <button
                type="button"
                className="map-item-active__close"
                onClick={reset}
            >
                <IClose />
            </button>
            <div className="map-item-active__name">{name}</div>
            <div className="map-item-active__address">{address}</div>
            {maxWeight > 0 && (
                <div className="map-item-active__row map-item-active__row--weight">
                    <IconBox />
                    <span>{`Вес: до  ${maxWeight} кг`}</span>
                </div>
            )}
            <div className="map-item-active__row">
                <IconClock />
                <span dangerouslySetInnerHTML={{ __html: workingHours }} />
            </div>
        </div>
    );
}
export default ActiveItem;
