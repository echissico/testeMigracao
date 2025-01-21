export interface OrganizationUnitModel {
  code: string,
  description: string,

  descriptionAbreviation: string,
  type: string,
  locationCode: string,
  locationDescription: string,
  parentId: number,
  territoryClassifierId: number,
  territoryClassifier: TerritoryClassifierModel;
  services: ServiceRateModel[];
}

export interface ServiceRateModel{

}

export interface TerritoryClassifierModel{

}


