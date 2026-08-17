import React from 'react';
import { Map, Placemark, YMaps } from 'react-yandex-maps';

import './style.sass';
import useMatch from '../../../hooks/useMatch';

const MapPickup = () => {
    const isMobile = useMatch('(max-width: 767px)');
    const options = {
        iconLayout: 'default#image',
        iconImageHref: '/local/templates/lukoil/images/svg/map-location.svg',
        iconImageSize: isMobile ? [48, 48] : [68, 68],
        iconImageOffset: isMobile ? [-24, -40] : [-34, -58],
        hideIconOnBalloonOpen: false,
        balloonOffset: isMobile ? [72, 10] : [78, 0],
        balloonPanelMaxMapArea: 0,
        balloonCloseButton: false,
    };

    return (
        <div className="pickup-map__container">
            <YMaps query={{ apikey: '808de448-7cfb-47e3-97bf-04dbc9ef9f65' }}>
                <Map
                    width="100%"
                    height="100%"
                    state={{
                        center: [55.698096, 37.719459],
                        zoom: isMobile ? 16 : 17,
                    }}
                    className="pickup-map"
                >
                    <Placemark
                        geometry={[55.698096, 37.719459]}
                        options={options}
                        modules={['geoObject.addon.balloon']}
                        // @ts-ignore
                        instanceRef={ref => {
                            ref && ref?.balloon?.open();
                        }}
                        properties={{
                            balloonContent:
                                '<div class="pickup-map-ball">Проектируемый проезд № 3723, вл12</div>',
                        }}
                    />
                </Map>
            </YMaps>
        </div>
    );
};

export default MapPickup;
