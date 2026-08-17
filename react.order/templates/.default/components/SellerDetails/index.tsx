import React, { memo } from 'react';
import Htag from '../core/Htag';
import SellerDetailsField from './SellerDetailsField';
import useMatch from '../../hooks/useMatch';
import RollableBlock from '../core/RollableBlock';
import { Dealer } from '../../types/OrderSale';
import {observer} from "mobx-react";
import {useStore} from "../../hooks/useStore";


function SellerDetails() {
    const { orderStore } = useStore();
    const details = orderStore?.data?.dealer;
    const isMobile = useMatch('(max-width: 767px)');
    if(!details) return null;
    return (
        <div className="seller-details">
            <Htag as="h2" className="seller-details__title">
                Реквизиты продавца
            </Htag>
            <div className="seller-details-box">
                {details?.name && (
                    <SellerDetailsField
                        label="Наименование:"
                        value={details?.name ?? ''}
                    />
                )}
                {details?.legalAddress && (
                    <SellerDetailsField
                        label="Юридический адрес:"
                        value={details?.legalAddress ?? ''}
                    />
                )}
                {!isMobile ? (
                    <>
                        {details?.inn && (
                            <SellerDetailsField
                                label="ИНН:"
                                value={details.inn ?? ''}
                            />
                        )}
                        {details?.kpp && (
                            <SellerDetailsField
                                label="КПП:"
                                value={details.kpp}
                            />
                        )}
                        {details?.ogrn && (
                            <SellerDetailsField
                                label="ОГРН:"
                                value={details.ogrn}
                            />
                        )}
                        {details?.bankDetails?.account && (
                            <SellerDetailsField
                                label="Р/сч:"
                                value={details?.bankDetails?.account ?? ''}
                            />
                        )}
                        {details?.bankDetails?.bankName && (
                            <SellerDetailsField
                                label="Банк:"
                                value={details?.bankDetails?.bankName ?? ''}
                            />
                        )}
                        {details?.bankDetails?.bik && (
                            <SellerDetailsField
                                label="БИК:"
                                value={details?.bankDetails?.bik ?? ''}
                            />
                        )}
                        {details?.bankDetails?.correspondentAccount && (
                            <SellerDetailsField
                                label="К/сч:"
                                value={
                                    details?.bankDetails
                                        ?.correspondentAccount ?? ''
                                }
                            />
                        )}
                    </>
                ) : (
                    <RollableBlock
                        titleOpen="Показать все "
                        titleClose="Свернуть"
                    >
                        <div className="seller-details-box">
                            {details?.inn && (
                                <SellerDetailsField
                                    label="ИНН:"
                                    value={details.inn ?? ''}
                                />
                            )}
                            {details?.kpp && (
                                <SellerDetailsField
                                    label="КПП:"
                                    value={details.kpp}
                                />
                            )}
                            {details?.ogrn && (
                                <SellerDetailsField
                                    label="ОГРН:"
                                    value={details.ogrn}
                                />
                            )}
                            {details?.bankDetails?.account && (
                                <SellerDetailsField
                                    label="Р/сч:"
                                    value={details?.bankDetails?.account ?? ''}
                                />
                            )}
                            {details?.bankDetails?.bankName && (
                                <SellerDetailsField
                                    label="Банк:"
                                    value={details?.bankDetails?.bankName ?? ''}
                                />
                            )}
                            {details?.bankDetails?.bik && (
                                <SellerDetailsField
                                    label="БИК:"
                                    value={details?.bankDetails?.bik ?? ''}
                                />
                            )}
                            {details?.bankDetails?.correspondentAccount && (
                                <SellerDetailsField
                                    label="К/сч:"
                                    value={
                                        details?.bankDetails
                                            ?.correspondentAccount ?? ''
                                    }
                                />
                            )}
                        </div>
                    </RollableBlock>
                )}
            </div>
        </div>
    );
}
export default observer(SellerDetails);
