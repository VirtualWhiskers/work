import clsx from 'clsx';
import React, { ReactNode } from 'react';
// @ts-ignore
import Modal from 'react-modal';

import './style.sass';

function IconClose() {
    return (
        <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M10.8333 10.8335L29.1666 29.1668" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            <path d="M10.8333 29.1665L29.1666 10.8332" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
    );
}

type TModalCustom = {
    isOpen: boolean;
    handleClose: () => void;
    title?: string;
    children: ReactNode;
    className?: string;
};

function ModalCustom({ isOpen, handleClose, title, children, className }: TModalCustom) {
    return (
        <Modal
            isOpen={isOpen}
            onRequestClose={handleClose}
            className={clsx('modal-custom', className)}
            overlayClassName="modal-custom-overlay"
            ariaHideApp={false}
            closeTimeoutMS={400}
        >
            <button type="button" className="modal-custom__close" onClick={handleClose}>
                <IconClose />
            </button>
            {title && title?.length > 0 && <h4 className="modal-custom__title">{title}</h4>}
            <div className="modal-custom__content">{children}</div>
        </Modal>
    );
}

export default ModalCustom;
