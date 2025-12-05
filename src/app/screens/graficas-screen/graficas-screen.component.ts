import { Component, OnInit } from '@angular/core';
import DatalabelsPlugin from 'chartjs-plugin-datalabels';
import { AdministradoresService } from 'src/app/services/administradores.service';
import { ChartData, ChartOptions } from 'chart.js';

@Component({
  selector: 'app-graficas-screen',
  templateUrl: './graficas-screen.component.html',
  styleUrls: ['./graficas-screen.component.scss']
})
export class GraficasScreenComponent implements OnInit {

  public total_user: any = {};

  // Histograma
  lineChartData: ChartData<'line'> = {
    labels: ["Administradores", "Maestros", "Alumnos"],
    datasets: [{
      data: [0, 0, 0],
      label: 'Total de usuarios',
      backgroundColor: '#F88406'
    }]
  };
  lineChartOption: ChartOptions = { responsive: true };
  lineChartPlugins = [DatalabelsPlugin];

  // Barras
  barChartData: ChartData<'bar'> = {
    labels: ["Administradores", "Maestros", "Alumnos"],
    datasets: [{
      data: [0, 0, 0],
      label: 'Total de usuarios',
      backgroundColor: ['#F88406', '#FCFF44', '#82D3FB']
    }]
  };
  barChartOption: ChartOptions = { responsive: true };
  barChartPlugins = [DatalabelsPlugin];

  // Circular (Pie)
  pieChartData: ChartData<'pie'> = {
    labels: ["Administradores", "Maestros", "Alumnos"],
    datasets: [{
      data: [0, 0, 0],
      label: 'Total de usuarios',
      backgroundColor: ['#FCFF44', '#F1C8F2', '#31E731']
    }]
  };
  pieChartOption: ChartOptions = { responsive: true };
  pieChartPlugins = [DatalabelsPlugin];

  // Dona (Doughnut)
  doughnutChartData: ChartData<'doughnut'> = {
    labels: ["Administradores", "Maestros", "Alumnos"],
    datasets: [{
      data: [0, 0, 0],
      label: 'Total de usuarios',
      backgroundColor: ['#F88406', '#FCFF44', '#31E7E7']
    }]
  };
  doughnutChartOption: ChartOptions = { responsive: true };
  doughnutChartPlugins = [DatalabelsPlugin];

  constructor(
    private administradoresServices: AdministradoresService
  ) { }

  ngOnInit(): void {
    this.obtenerTotalUsers();
  }

  public obtenerTotalUsers() {
    this.administradoresServices.getTotalUsuarios().subscribe({
      next: (response) => {
        this.total_user = response;

        const admins = this.total_user.admins || 0;
        const maestros = this.total_user.maestros || 0;
        const alumnos = this.total_user.alumnos || 0;
        const valores = [admins, maestros, alumnos];

        // Actualizar datos
        this.lineChartData.datasets[0].data = valores;
        this.barChartData.datasets[0].data = valores;
        this.pieChartData.datasets[0].data = valores;
        this.doughnutChartData.datasets[0].data = valores;


      },
      error: (error) => {
        console.error("Error al obtener total de usuarios:", error);
        alert("No se pudo obtener el total de cada rol de usuarios");
      }
    });
  }
}
