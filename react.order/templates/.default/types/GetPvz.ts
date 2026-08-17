export interface IGetPvz {
    DeliveryType_id: string;
    Code: string;
    Name: string;
    CityCode: string;
    City: string;
    WorkTime: string;
    Address: string;
    Phone: string;
    CoordX: string;
    CoordY: string;
    IsCashPayable: string;
    IsCardPayable: string;
    FIAS: string;
    MaxWeight: string;
    IsHandout: string;
}

export interface IIGetPvzNormalize extends IGetPvz {
    coords: [number, number];
    CompanyName: string;
}
