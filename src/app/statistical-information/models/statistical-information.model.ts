import { BaseModel } from "src/app/core/base.model"
import { GuestForeignModel, RegisterguestforeignModel } from "./guestovernight.model"


export interface RoomOccupancyModel{
    id: number,
    occupancyLevel: number,
    pricePerRoom: number,
    month: string,
    occupiedBeds: string,
    roomTypeId: number,
    roomType: RoomTypeModel,
    enterpriseId: number,
    enterprise: EnterpriseModel,


}

export interface EnterpriseModel{
    id: number,
    nuit: number,
    commercialName: string,
    explorationArea: string,
    phoneNumber: number
}

export interface RegisterRoomOccupancyModel extends BaseModel{
    roomTypeId?: RoomTypeModel,
    occupancyLevel: number,
    pricePerRoom: number,
    month: string,
    day: string,
    occupiedBeds: number,
    enterpriseId: number,
    // roomType: RoomTypeModel

}

export interface RoomTypeModel extends BaseModel{
    id?: number,
    type: string,
    code: number,
    month: string,
    description: string

}

export interface GuestOvernightModel{
    residentGuests: number,
    nonResidentGuests: number,
    residentOvernights: number,
    nonResidentOvernights: number,
    month: string,
    countryOfOriginId: number,
    countryOfOrigin: CountriesModel
    enterpriseId: number,
    enterprise: EnterpriseModel
}

export interface EnterpriseModel{
    id: number,
    nuit: number,
    commercialName: string,
    explorationArea: string,
    phoneNumber: number
}

export interface CountriesModel{
    id: number,
    code: number,
    name: string
}

export interface RegisterGuestOvernightModel{
    month: string,
    residentGuests: number,
    nonResidentGuests: number,
    residentOvernights: number,
    nonResidentOvernights: number,
    enterpriseId: number,
    countryOfOriginId: number
}


export interface StatsInformationDTO{
    roomOccupancy: RegisterRoomOccupancyModel[];
    guestOvernight: RegisterGuestOvernightModel[];
    guestForeign: RegisterguestforeignModel[];
}


export interface revenueStats{
    enterpriseId: number;
    month: String;
    revenueType: number;
}

export interface revenuePayment{
    countryId: String;
    bankId: number;
    month: String;
    value: number;
}

export interface StatsPaymentDTO{
    revenueStats: revenueStats;
    revenuePayment: revenuePayment;
}