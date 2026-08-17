import React, { ReactNode, useEffect, useRef } from 'react';
import clsx from 'clsx';
import useOnClickOutside from '../../../hooks/useOnClickOutside';

import './style.sass';

function IconClose() {
    return (
        <svg
            width="14"
            height="14"
            viewBox="0 0 14 14"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
        >
            <path
                d="M1 1L13 13"
                stroke="#9D9D9D"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            <path
                d="M13 1L1 13"
                stroke="#9D9D9D"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    );
}

interface IOrderListModal {
    children: ReactNode;
    closeModal: () => void;
    title: string;
    isOpen: boolean;
}

function OrderListModal({
    children,
    closeModal,
    title,
    isOpen,
}: IOrderListModal) {
    const ref = useRef<HTMLDivElement>(null);
    useOnClickOutside(ref, closeModal);

    useEffect(() => {
        if (isOpen) {
            window?.document.body.classList.add('noScroll');
        } else {
            window?.document.body.classList.remove('noScroll');
        }
    }, [isOpen]);

    return (
        <>
            <div
                className={clsx('order-list-modal', isOpen && 'open')}
                ref={ref}
            >
                <div className="order-list-modal-wrap">
                    <div className="order-list-modal__top">
                        <div className="order-list-modal__title">{title}</div>
                        <button
                            className="order-list-modal__close"
                            type="button"
                            onClick={closeModal}
                        >
                            <IconClose />
                        </button>
                    </div>
                    <div className="order-list-modal__content">{children}</div>
                </div>
            </div>
            <div
                className={clsx('order-list-modal-overlay', isOpen && 'open')}
            />
        </>
    );
}
export default OrderListModal;
