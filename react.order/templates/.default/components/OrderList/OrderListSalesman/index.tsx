import React from 'react';
import './style.sass';

interface IOrderListSalesman {
    label: string;
    name: string;
    phone: string;
}

function OrderListSalesman({ label, name, phone }: IOrderListSalesman) {
    return (
        <div className="salesman">
            <div className="salesman__label">{label}</div>
            <div className="salesman__name">{name}</div>
            <a
                href={`tel:${phone.replace(/[^+0-9]/g, '')}`}
                className="salesman__phone"
            >
                {phone}
            </a>
        </div>
    );
}
export default OrderListSalesman;
