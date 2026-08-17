import React, {memo} from 'react';

import cn from './style.module.sass';

type TBanner = {
    imgSrc: string
}

function Banner({imgSrc}: TBanner ) {
    return (
        <img src={imgSrc} alt="" className={cn.banner} width={474} height={150}/>
    );
}

export default memo(Banner);
