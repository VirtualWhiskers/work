import React from 'react';
import './style.sass';

interface ISellerDetailsField {
    label: string;
    value: string;
}

function SellerDetailsField({ label, value }: ISellerDetailsField) {
    return (
        <div className="seller-details-field">
            <div className="seller-details-field__label">{label}</div>
            {value && (
                <div
                    className="seller-details-field__value"
                    dangerouslySetInnerHTML={{ __html: value }}
                />
            )}
        </div>
    );
}

export default SellerDetailsField;
