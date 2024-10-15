export interface StatsDataModel{
  launchedTenders: number;
  adjudicatedTenders: number;
  directAwards: number;
  signedContracts: number;
  sets: ChartDataSetModel[];
  periodLabels: string[];
}

export interface ChartDataSetModel{
  label: string;
  data: number[];
}

