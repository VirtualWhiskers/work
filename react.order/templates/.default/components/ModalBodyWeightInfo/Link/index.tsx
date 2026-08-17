import React, {memo} from 'react';

import cn from './style.module.sass';

function Icon() {
    return (
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M6 13L10.5 8.5L6 4" stroke="currentColor" strokeWidth="2"/>
        </svg>
    )
}

type TLink = {
    href: string;
    name: string;
}

function Link({href, name}: TLink) {
    return (
        <a href={href} className={cn.link} target="_blank">
            <span>{name}</span>
            <Icon />
        </a>
    );
}


export default memo(Link);
