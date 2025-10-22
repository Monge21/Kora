<template>
  <ion-card class="spending-card">
    <ion-card-header class="spending-card-header">
      <ion-card-title>Gasto por Categoría</ion-card-title>
      <ion-card-subtitle>
        Aquí tienes un desglose de tus gastos de este mes.
      </ion-card-subtitle>
    </ion-card-header>

    <ion-card-content>
      <apexchart
        type="bar"
        :options="chartOptions"
        :series="chartSeries"
        height="280"
      />
    </ion-card-content>
  </ion-card>
</template>

<script>
import { IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent } from "@ionic/vue";
import VueApexCharts from "vue3-apexcharts";

export default {
  name: "GraficaGastos",
  components: {
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardSubtitle,
    IonCardContent,
    apexchart: VueApexCharts,
  },
  computed: {
    gastoPorCategoria() {
      const transacciones = this.$store.getters.getTransacciones;

      const categoryMap = {};
      transacciones
        .filter((t) => t.tipo === "Gasto")
        .forEach((t) => {
          const cat = t.categoria.nombre;
          categoryMap[cat] = (categoryMap[cat] || 0) + t.monto;
        });

      return Object.entries(categoryMap)
        .map(([nombre, total]) => ({ nombre, total }))
        .sort((a, b) => b.total - a.total);
    },
    chartSeries() {
      return [
        {
          name: "Gasto",
          data: this.gastoPorCategoria.map((c) => c.total),
        },
      ];
    },
    chartOptions() {
      return {
        chart: {
          type: "bar",
          toolbar: { show: false },
        },
        plotOptions: {
          bar: {
            horizontal: true,
            barHeight: "50%",
            borderRadius: 4,
          },
        },
        xaxis: {
          categories: this.gastoPorCategoria.map((c) => c.nombre),
        },
        colors: ["#3880ff"],
        dataLabels: { enabled: false },
        tooltip: {
          custom: ({ series, seriesIndex, dataPointIndex, w }) => {
            const value = series[seriesIndex][dataPointIndex];
            return `
              <div style="
                padding: 8px 12px;
                background: #fff;
                border-radius: 6px;
                box-shadow: 0 2px 6px rgba(0,0,0,0.15);
                font-size: 14px;
                color: #000;
              ">
                <strong>${w.globals.labels[dataPointIndex]}</strong><br/>
                ${new Intl.NumberFormat("es-SV", {
                  style: "currency",
                  currency: "USD",
                }).format(value)}
              </div>
            `;
          },
        },
      };
    },
  },
};
</script>

<style scoped>
.spending-card {
  --background: var(--ion-color-light, #ffffff);
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
  border-radius: 0.5rem;
  margin: 16px;
}

.spending-card-header {
  padding: 1rem 1.25rem 0.5rem;
}

ion-card-title {
  font-size: 1.125rem;
  font-weight: 600;
  color: var(--ion-color-dark, #000000);
}

ion-card-subtitle {
  font-size: 0.875rem;
  color: var(--ion-color-medium, #666666);
  margin-top: 0.25rem;
}
</style>


