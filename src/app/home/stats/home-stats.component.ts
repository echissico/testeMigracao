import { Component, OnInit, ViewChild } from '@angular/core';
import { ChartDataSets, ChartOptions, ChartType } from 'chart.js';
import { Color, BaseChartDirective, Label } from 'ng2-charts';
import { ChartDataSetModel, StatsDataModel } from './stats.model';
import { StatsService } from './stats.service';

@Component({
  selector: 'pcp-home-stats',
  templateUrl: './home-stats.component.html'
})
export class HomeStatsComponent implements OnInit {

  statsData: StatsDataModel;
  sets: ChartDataSetModel[] = [];
  public lineChartData: ChartDataSets[] = [];
  public lineChartLabels: Label[] = [];

  constructor(private statsService: StatsService) { 
    this.statsData = {} as StatsDataModel;
  }

  ngOnInit() {
    this.statsService
      .getStatsData()
      .subscribe((response) => {
        this.statsData = response;
        this.lineChartData = this.statsData.sets;
        this.lineChartLabels = this.statsData.periodLabels;
      });
  }

 
  public lineChartOptions: (ChartOptions & { annotation: any }) = {
    responsive: true,
    scales: {
      // We use this empty structure as a placeholder for dynamic theming.
      xAxes: [{
        gridLines: {
          color: '#333333',
        },
        ticks: {
          fontColor: '#cccccc',
        }
      }],
      yAxes: [
        {
          id: 'y-axis-0',
          position: 'left',
          gridLines: {
            color: '#333333',
          },
          ticks: {
            fontColor: '#cccccc',
          }
        }
      ]
    },
    annotation: {
      annotations: [
        {
          type: 'line',
          mode: 'vertical',
          scaleID: 'x-axis-0',
          value: 'March',
          borderColor: 'orange',
          borderWidth: 2,
          label: {
            enabled: true,
            fontColor: 'orange',
            content: 'LineAnno'
          }
        },
      ],
    },
  };
  public lineChartColors: Color[] = [
    { // grey
      backgroundColor: 'rgba(0, 140, 100,0.2)',
      borderColor: 'rgba(0, 140, 100,1)',
      pointBackgroundColor: 'rgba(0, 140, 100,1)',
      pointBorderColor: '#fff',
      pointHoverBackgroundColor: '#fff',
      pointHoverBorderColor: 'rgba(0, 140, 100,0.8)'
    },
    { // dark grey
      backgroundColor: 'rgba(245, 188, 18,0.2)',
      borderColor: 'rgba(245, 188, 18,1)',
      pointBackgroundColor: 'rgba(245, 188, 18,1)',
      pointBorderColor: '#fff',
      pointHoverBackgroundColor: '#fff',
      pointHoverBorderColor: 'rgba(245, 188, 18,1)'
    },
    { // red
      backgroundColor: 'rgba(68, 99, 131,0.3)',
      borderColor: 'rgba(68, 99, 131, 1)',
      pointBackgroundColor: 'rgba(68, 99, 131,1)',
      pointBorderColor: '#fff',
      pointHoverBackgroundColor: '#fff',
      pointHoverBorderColor: 'rgba(68, 99, 131,0.8)'
    },
    { // red
      backgroundColor: 'rgba(213, 28, 23,0.3)',
      borderColor: 'rgba(213, 28, 23, 1)',
      pointBackgroundColor: 'rgba(213, 28, 23,1)',
      pointBorderColor: '#fff',
      pointHoverBackgroundColor: '#fff',
      pointHoverBorderColor: 'rgba(213, 28, 23,0.8)'
    }
  ];
  public lineChartLegend = false;
  public lineChartType: ChartType = 'line';
  public lineChartPlugins;

  @ViewChild(BaseChartDirective, { static: true }) chart: BaseChartDirective;

  public randomize(): void {
    for (let i = 0; i < this.lineChartData.length; i++) {
      for (let j = 0; j < this.lineChartData[i].data.length; j++) {
        this.lineChartData[i].data[j] = this.generateNumber(i);
      }
    }
    this.chart.update();
  }

  private generateNumber(i: number) {
    return Math.floor((Math.random() * (i < 2 ? 100 : 1000)) + 1);
  }

  // events
  public chartClicked({ event, active }: { event: MouseEvent, active: {}[] }): void {
    console.log(event, active);
  }

  public chartHovered({ event, active }: { event: MouseEvent, active: {}[] }): void {
    console.log(event, active);
  }

  public hideOne() {
    const isHidden = this.chart.isDatasetHidden(1);
    this.chart.hideDataset(1, !isHidden);
  }

  public pushOne() {
    this.lineChartData.forEach((x, i) => {
      const num = this.generateNumber(i);
      const data: number[] = x.data as number[];
      data.push(num);
    });
    this.lineChartLabels.push(`Label ${this.lineChartLabels.length}`);
  }

  public changeColor() {
    this.lineChartColors[2].borderColor = 'green';
    this.lineChartColors[2].backgroundColor = `rgba(0, 255, 0, 0.3)`;
  }

  public changeLabel() {
    this.lineChartLabels[2] = ['1st Line', '2nd Line'];
    // this.chart.update();
  }
}
