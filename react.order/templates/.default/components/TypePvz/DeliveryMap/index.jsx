import React, { Component } from 'react';
import { YMaps, Map, ObjectManager, SearchControl } from 'react-yandex-maps';
import './style.sass';
import { CODE_CDEK } from '../../../utils/constants';

const SIZE_ICON = 48;

const SIZE_ICON_ACTIVE = SIZE_ICON * 2;

const pathImg = '/local/templates/lukoil/images/map';

const COMPANY = {
    [CODE_CDEK]: {
        image: `${pathImg}/company/cdek.svg`,
        imageActive: `${pathImg}/company/cdek.svg`,
        size: [SIZE_ICON, SIZE_ICON],
        sizeActive: [SIZE_ICON_ACTIVE, SIZE_ICON_ACTIVE],
        offset: [-7, -19],
        offsetActive: [-16, -38],
    },
    114: {
        image: `${pathImg}/company/dpd.svg`,
        imageActive: `${pathImg}/company/dpd.svg`,
        size: [SIZE_ICON, SIZE_ICON],
        sizeActive: [SIZE_ICON_ACTIVE, SIZE_ICON_ACTIVE],
        offset: [-7, -19],
        offsetActive: [-16, -38],
    },
    38: {
        image: `${pathImg}/company/pickpoint.svg`,
        imageActive: `${pathImg}/company/pickpoint.svg`,
        size: [SIZE_ICON, SIZE_ICON],
        sizeActive: [SIZE_ICON_ACTIVE, SIZE_ICON_ACTIVE],
        offset: [-7, -19],
        offsetActive: [-16, -38],
    },
    36: {
        image: `${pathImg}/company/boxberry.svg`,
        imageActive: `${pathImg}/company/boxberry.svg`,
        size: [SIZE_ICON, SIZE_ICON],
        sizeActive: [SIZE_ICON_ACTIVE, SIZE_ICON_ACTIVE],
        offset: [-7, -19],
        offsetActive: [-16, -38],
    },
    16: {
        image: `${pathImg}/company/pr.svg`,
        imageActive: `${pathImg}/company/pr.svg`,
        size: [SIZE_ICON, SIZE_ICON],
        sizeActive: [SIZE_ICON_ACTIVE, SIZE_ICON_ACTIVE],
        offset: [-7, -19],
        offsetActive: [-16, -38],
    },
    117: {
        image: `${pathImg}/company/pr.svg`,
        imageActive: `${pathImg}/company/pr.svg`,
        size: [SIZE_ICON, SIZE_ICON],
        sizeActive: [SIZE_ICON_ACTIVE, SIZE_ICON_ACTIVE],
        offset: [-7, -19],
        offsetActive: [-16, -38],
    },
    119: {
        image: `${pathImg}/company/pony.svg`,
        imageActive: `${pathImg}/company/pony.svg`,
        size: [48, 48],
        sizeActive: [96, 96],
        offset: [-7, -19],
        offsetActive: [-16, -38],
    },
};

class DeliveryMap extends Component {
    state = {
        customBalloonContentLayout: null,
        isLoading: true,
    };

    handleApiAvaliable = ymaps => {
        this.ymaps = ymaps;

        const arrElementCompany = [
            '{% for geoObject in properties.geoObjects %}',
            `<div dataPlacemarkIndex="{{ geoObject.properties.placemarkIndex }}"
                  class="{{ geoObject.properties.classBallon }}">
                  <span class="delivery-balloon-item-bold">{{ geoObject.properties.Code|raw }}:</span>
                  {{ geoObject.properties.Address|raw }}
             </div>`,
            '{% endfor %}',
        ];

        const customBalloonContentLayout = ymaps.templateLayoutFactory.createClass(
            `<div class="delivery-balloon-title">Выберите пункт выдачи заказа</div>${arrElementCompany.join(
                ''
            )}`
        );

        this.setState({
            customBalloonContentLayout,
        });

        let timerId;
        if (this.myMap && !timerId) {
            const timerId = setInterval(() => {
                if (this.myMap?.geoObjects?.getBounds()) {
                    this.myMap.setBounds(this.myMap.geoObjects.getBounds(), {
                        checkZoomRange: true,
                    });
                    clearInterval(timerId);
                    this.setState({
                        isLoading: false,
                    });
                }
            }, 100);
        }
    };

    handleClusterBalloonClick = ({ target }, listCompanyForMap) => {
        const { classList } = target;
        const { setSelectedPoint } = this.props;

        const setSelectPointByIndex = el => {
            const index = el.getAttribute('dataPlacemarkIndex');
            setSelectedPoint(listCompanyForMap[index]);
        };

        if (classList.contains('delivery-balloon-item')) {
            setSelectPointByIndex(target);
        } else if (classList.contains('delivery-balloon-item-bold')) {
            setSelectPointByIndex(target.parentNode);
        }
    };

    /**
     * отвечает на вопрос: это активный пункт?
     * @param indexActivePlacemark - индекс активной точки
     * @param index - индекс текущей точки
     * @returns {boolean}
     */
    // isActivePlacemark = (indexActivePlacemark, index) => {
    //     if (indexActivePlacemark === null || indexActivePlacemark === '') {
    //         return false;
    //     } else {
    //         return Number(indexActivePlacemark) === index;
    //     }
    // };

    getPoints = () => {
        const { listCompanyForMap, indexActivePlacemark } = this.props;

        if (indexActivePlacemark?.Code) {
            this.myMap?.panTo(indexActivePlacemark.coords, {
                delay: 1000,
            });
        }

        return listCompanyForMap.map((params, index) => {
            // const isActivePlacemark = this.isActivePlacemark(indexActivePlacemark, index);
            const isActive = params?.Code === indexActivePlacemark?.Code;

            let options = {
                iconLayout: 'default#image',
                iconImageHref: isActive
                    ? `${pathImg}/selected-mark.png`
                    : `${pathImg}/red-mark.png`,
                iconImageSize: isActive ? [32, 44] : [14, 19],
                iconImageOffset: isActive ? [-16, -44] : [-7, -19],
            };

            if (Object.keys(COMPANY).includes(params?.DeliveryType_id)) {
                const item = COMPANY[params?.DeliveryType_id];

                options = {
                    iconLayout: 'default#image',
                    iconImageHref: isActive ? item.imageActive : item.image,
                    iconImageSize: isActive ? item.sizeActive : item.size,
                    iconImageOffset: isActive ? item.offsetActive : item.offset,
                };
            }

            const classBallon = isActive
                ? 'delivery-balloon-item delivery-balloon-item--active'
                : 'delivery-balloon-item';

            return {
                type: 'Feature',
                id: Math.random(),

                geometry: {
                    type: 'Point',
                    coordinates: params.coords,
                },
                options,
                properties: {
                    ...params,
                    placemarkIndex: index,
                    classBallon,
                },
            };
        });
    };

    defaultState = {
        center: [55.757087, 37.586798],
        zoom: 4,
        controls: [],
        behaviors: ['default', 'scrollZoom'],
    };

    instanceRefObjectManager = ref => {
        if (ref) {
            this.objectManagerRef = ref;
            this.clickEventIsAssigned = true;
            return ref.objects.events.add('click', this.handleBalloonClick);
        }
    };

    handleBalloonClick = event => {
        const { setSelectedPoint } = this.props;
        const objectId = event.get('objectId');
        const item = this.objectManagerRef.objects.getById(objectId);
        if (item) {
            const { properties } = item;
            setSelectedPoint(properties);
        }
    };

    clickEventIsAssigned = false;

    render() {
        const {
            listCompanyForMap,
            indexActivePlacemark,
            setSelectedPoint,
        } = this.props;

        const { customBalloonContentLayout, isLoading } = this.state;

        const optionsOfObjectManager = {
            clusterize: true,
            gridSize: 32,
            clusterDisableClickZoom: false,
            clusterBalloonMaxHeight: 200,
            clusterIcons: [
                {
                    href: `${pathImg}/circle.svg`,
                    size: [45, 45],
                    offset: [-13, -13],
                },
            ],
        };

        if (customBalloonContentLayout) {
            optionsOfObjectManager.clusterBalloonContentLayout = customBalloonContentLayout;
        }

        return (
            <div
                className={`mapWrap`}
                onClick={e =>
                    this.handleClusterBalloonClick(e, listCompanyForMap)
                }
            >
                <YMaps
                    query={{ apikey: '808de448-7cfb-47e3-97bf-04dbc9ef9f65' }}
                >
                    <Map
                        defaultState={this.defaultState}
                        onLoad={this.handleApiAvaliable}
                        modules={['templateLayoutFactory', 'package.full']}
                        instanceRef={ref => (this.myMap = ref)}
                        options={{ suppressMapOpenBlock: true }}
                        className="map"
                    >
                        <SearchControl
                            options={{
                                noPopup: true,
                                float: 'left',
                                provider: 'yandex#map',
                            }}
                        />
                        <ObjectManager
                            instanceRef={
                                this.clickEventIsAssigned
                                    ? null
                                    : this.instanceRefObjectManager
                            }
                            options={optionsOfObjectManager}
                            objects={{
                                openBalloonOnClick: true,
                                preset: 'islands#greenDotIcon',
                            }}
                            clusters={{
                                // preset: 'islands#blueClusterIcons',
                                openBalloonOnClick: true,
                            }}
                            features={{
                                type: 'FeatureCollection',
                                features: this.getPoints(),
                            }}
                            modules={[
                                'objectManager.addon.objectsBalloon',
                                'objectManager.addon.objectsHint',
                                'package.full',
                            ]}
                        />
                    </Map>
                </YMaps>
            </div>
        );
    }
}

export default DeliveryMap;
