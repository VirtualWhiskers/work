import React, { memo } from 'react';
import clsx from 'clsx';
import cn from './style.module.sass';
import Radio from '../../core/Radio';
import { EDeliveryType } from '../../../utils/constants';

interface ITabItem {
    id: number;
    label: string;
    value: string;
    disabled?: boolean;
    message?: string;
    warningMessage?: string;
    position?: number;
}

interface ITabControlMobile {
    tabItems: ITabItem[];
    className?: string;
    handleClick: (code: EDeliveryType) => void;
    activeTabCode: string;
}

function TabControlMobile({ tabItems, handleClick, activeTabCode, className }: ITabControlMobile) {
    if (tabItems.length === 0) return null;
    return (
        <div className={clsx(cn.tabs, className)}>
            {tabItems.map((tab, idx) => (
                <div key={idx} className={cn.tabsItem}>
                    <Radio
                        name={tab.value}
                        label={tab.label}
                        id={tab.value}
                        checked={tab.value === activeTabCode}
                        onChange={() => handleClick(tab.value as EDeliveryType)}
                        disabled={tab.disabled}
                    />
                    {tab.message && tab.message?.length > 0 && <div className={cn.tabsItemMessage} dangerouslySetInnerHTML={{ __html: tab.message }} />}
                    {tab.warningMessage && tab.warningMessage?.length > 0 && <div className={cn.tabsItemMessage}>{tab.warningMessage}</div>}
                </div>
            ))}
        </div>
    );
}

export default memo(TabControlMobile);
