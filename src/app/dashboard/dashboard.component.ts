import { Component, OnInit } from '@angular/core';
import * as Highcharts from 'highcharts';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {




  Highcharts: typeof Highcharts = Highcharts;

  chartOptions = {
    chart: {
      zoomType: "x",
      type: "line"
    },
    credits: {
      enabled: false, // Disable Highcharts.com credits
    },
    title: {
      text: 'الإرساليات المرسلة في هذه الفترة', // Add your desired chart title
      style: {
        fontWeight: 'bold', // Make the title bold
        fontSize: '25px', // Set the font size to 20 pixels
      },
    },
    xAxis: {
      type: 'category', // Specify the x-axis type as category
      categories: [
        '2023-05-01', '2023-05-02', '2023-05-03', '2023-05-04', '2023-05-05',
        '2023-05-06', '2023-05-07', '2023-05-08', '2023-05-09', '2023-05-10',
        '2023-05-11', '2023-05-12', '2023-05-13', '2023-05-14', '2023-05-15',
        '2023-05-16', '2023-05-17', '2023-05-18', '2023-05-19', '2023-05-20',
        '2023-05-21', '2023-05-22', '2023-05-23', '2023-05-24', '2023-05-25',
        '2023-05-26', '2023-05-27', '2023-05-28', '2023-05-29', '2023-05-30',
        '2023-05-31', '2023-06-01', '2023-06-02', '2023-06-03', '2023-06-04',
        '2023-06-05', '2023-06-06', '2023-06-07', '2023-06-08', '2023-06-09',
        '2023-06-10', '2023-06-11', '2023-06-12', '2023-06-13', '2023-06-14',
        '2023-06-15', '2023-06-16', '2023-06-17', '2023-06-18', '2023-06-19',
        '2023-06-20', '2023-06-21', '2023-06-22', '2023-06-23', '2023-06-24',
        '2023-06-25', '2023-06-26', '2023-06-27', '2023-06-28', '2023-06-29',
        '2023-06-30', '2023-07-01',
      ],
    },
    yAxis: {
    title: {
      text: 'المجموع',
    },
  },
    series: [
      {
        name: 'الإرساليات المرسلة',
        type: "line",
        data: [10, 5, 20, 25, 10, 50, 10, 11, 60, 30, 35, 21, 25, 30, /**/ 10, 5, 20, 25, 10, 50, 10, 11, 60, 30, 35, 21, 25, 30, 5, 6, 17, 10, 5, 20, 25, 10, 50, 10, 11, 60, 30, 35, 21, 25, 30, /**/ 10, 5, 20, 25, 10, 50, 10, 11, 60, 30, 35, 21, 25, 30, 5, 6, 17],
        color: '#21cbd4',
      }
    ]
  };











  public chartData: Object [];
  
  public primaryXAxis: Object;
  ngOnInit(): void {
  // Data for chart series
  this.chartData = 
  [
    { "date": "2014", "nb": 10 },
    { "date": "2015", "nb": 20 },
    { "date": "2016", "nb": 5 },
    { "date": "2017", "nb": 30 },
    { "date": "2018", "nb": 15 },
    { "date": "2019", "nb": 25 },
    { "date": "2020", "nb": 8 },
    { "date": "2021", "nb": 18 },
    { "date": "2022", "nb": 35 },
    { "date": "2023", "nb": 12 },
    { "date": "2024", "nb": 42 },
    { "date": "2025", "nb": 3 },
    { "date": "2026", "nb": 28 },
    { "date": "2027", "nb": 7 },
    { "date": "2028", "nb": 22 },
    { "date": "2029", "nb": 38 },
    { "date": "2030", "nb": 16 },
    { "date": "2031", "nb": 5 },
    { "date": "2032", "nb": 20 },
    { "date": "2033", "nb": 10 },
    { "date": "2034", "nb": 30 },
    { "date": "2035", "nb": 15 },
    { "date": "2036", "nb": 25 },
    { "date": "2037", "nb": 8 },
    { "date": "2038", "nb": 18 },
    { "date": "2039", "nb": 35 },
    { "date": "2040", "nb": 12 },
    { "date": "2041", "nb": 42 },

  ]
  ;
    this.primaryXAxis = { valueType: 'Category' };
  }

}
