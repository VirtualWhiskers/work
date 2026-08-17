import React, { memo } from 'react';
import clsx from 'clsx';
import cn from './style.module.sass';

interface ITabItem {
    id: number;
    label: string;
    value: string;
    disabled?: boolean;
    message?: string;
    warningMessage?: string;
}

interface ITabControl {
    tabItems: ITabItem[];
    className?: string;
    handleClick: (code: string) => void;
    activeTabCode: string;
}

function TabControl({ tabItems, handleClick, activeTabCode, className }: ITabControl) {
    if (tabItems.length === 0) return null;
    return (
        <div className={clsx(cn.tabs, className)}>
            {tabItems.map((tab, idx) => (
                <button
                    key={idx}
                    type="button"
                    className={clsx(cn.tabsItem, tab.value === activeTabCode && cn.active, tab.disabled && cn.disabled)}
                    onClick={() => handleClick(String(tab.value))}
                    dangerouslySetInnerHTML={{ __html: tab.label }}
                />
            ))}
        </div>
    );
}

export default memo(TabControl);
