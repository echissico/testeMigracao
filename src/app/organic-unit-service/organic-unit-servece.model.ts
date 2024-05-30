  export interface OrganicUnitModel {
    id: number
    code: string
	  description: string
	  sector: string
    status: boolean

  }

  export interface OrganicUnitServiceModel {
    id: number
    code: string
	  description: string
	  organicUnit: string
    status: boolean

  }

  export interface ParameterizeModel {
    id: number
    status: string
    code: string
    description: string
	  amount: number
    currency: string
    startDate: Date
    endDate: Date
    organicUnitService: OrganicUnitServiceModel
    observation: string
    // conformanceType: string
    conformance: ConformenceModel[]

  }

  export interface ConformenceModel {
    id: number
    observation: string
    conformanceType: string
    conformanceDate: Date
    status: boolean


  }

