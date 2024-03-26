import { BaseModel } from "src/app/core/base.model"
import { EnterpriseModel } from "./enterprise.model"


export interface RoomOccupancyModel{
    id: number,
    occupancyLevel: number,
    pricePerRoom: number,
    month: string,
    occupiedBeds: string,
    roomTypeId: number,
    roomType: RoomTypeModel,
    enterpriseId: number,
    enterprise: EnterpriseModel


}

// export interface EnterpriseModel{
//     id: number,
//     nuit: number,
//     commercialName: string,
//     explorationArea: string,
//     phoneNumber: number
// }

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
