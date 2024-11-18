import { BaseModel } from "../base.model";

export interface SlideModel extends BaseModel {
    title: string;
    body: string;
    featured: boolean;
    displayOrder: number;
    linkUrl: string;
    linkText: string;
}