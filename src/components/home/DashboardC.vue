<template>
  <ion-page>
    <ion-content class="ion-padding dashboard">
      <v-app>
        <v-container fluid>

        <!-- Encabezado -->
        <v-row>
          <v-col cols="12">
            <h2 class="text-h6 font-weight-bold">¡Bienvenido de nuevo!</h2>
            <p class="text-body-2 text-grey">Aquí tienes un resumen de tu actividad financiera.</p>
          </v-col>
        </v-row>

        <!-- Tarjetas resumen -->
        <v-row dense>
          <v-col
            cols="12"
            sm="4"
            v-for="card in resumen"
            :key="card.titulo"
          >
            <v-card class="pa-4" elevation="2" outlined>
              <v-card-title class="text-subtitle-1">{{ card.titulo }}</v-card-title>
              <v-card-text class="text-h5 font-weight-bold text-primary">
                {{ card.monto }}
              </v-card-text>
            </v-card>
          </v-col>
        </v-row>

        <!-- Gráfico + Presupuesto -->
        <v-row>
          <v-col cols="12" md="7">
            <v-card class="pa-4" outlined>
              <v-card-title class="text-subtitle-1 font-weight-medium">Gasto por Categoría</v-card-title>
              <v-card-text>
                <canvas id="gastoCategoriaChart"></canvas>
              </v-card-text>
            </v-card>
          </v-col>

          <v-col cols="12" md="5">
            <v-card class="pa-4" outlined>
              <v-card-title class="text-subtitle-1 font-weight-medium">Estado del Presupuesto y Alertas</v-card-title>
              <v-card-text>
                <div v-for="alert in alertas" :key="alert.categoria" class="mb-4">
                  <v-alert
                    type="warning"
                    density="comfortable"
                    variant="tonal"
                    class="mb-2"
                  >
                    ¡Cerca del límite! Has gastado
                    {{ alert.usado }} de tu presupuesto de {{ alert.limite }}
                    para {{ alert.categoria }}.
                  </v-alert>
                  <v-progress-linear
                    :model-value="alert.porcentaje"
                    color="warning"
                    height="8"
                    rounded
                  />
                </div>
              </v-card-text>
            </v-card>
          </v-col>
        </v-row>

        <!-- Transacciones recientes -->
        <v-row>
          <v-col cols="12">
            <v-card class="pa-4" outlined>
              <div class="d-flex justify-space-between align-center mb-3">
                <v-card-title class="text-subtitle-1 font-weight-medium">
                  Transacciones Recientes
                </v-card-title>
                <ion-button fill="outline" size="small" color="primary">
                  Ver Todas
                </ion-button>
              </div>

              <v-table density="compact">
                <thead>
                  <tr>
                    <th>Descripción</th>
                    <th>Categoría</th>
                    <th>Fecha</th>
                    <th class="text-right">Monto</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="(t, i) in transacciones" :key="i">
                    <td>{{ t.descripcion }}</td>
                    <td>{{ t.categoria }}</td>
                    <td>{{ t.fecha }}</td>
                    <td
                      class="text-right font-weight-bold"
                      :class="t.monto > 0 ? 'text-success' : 'text-error'"
                    >
                      {{ t.monto > 0 ? '+' : '' }}${{ t.monto.toFixed(2) }}
                    </td>
                  </tr>
                </tbody>
              </v-table>
            </v-card>
          </v-col>
        </v-row>

      </v-container>
      </v-app>
    </ion-content>
  </ion-page>
</template>

<script setup>
import {
  IonPage,
  IonContent,
  IonButton,
} from "@ionic/vue";
import { ref, onMounted } from "vue";
import Chart from "chart.js/auto";

const resumen = ref([
  { titulo: "Ingresos Totales", monto: "$5,000.00" },
  { titulo: "Gastos Totales", monto: "$1,740.45" },
  { titulo: "Ahorro Neto (Este Mes)", monto: "$3,259.55" },
]);

const alertas = ref([
  { categoria: "Compras", usado: "$385.00", limite: "$400.00", porcentaje: 96 },
  { categoria: "Vivienda", usado: "$1,500.00", limite: "$1,600.00", porcentaje: 94 },
]);

const transacciones = ref([
  { descripcion: "Café de la mañana", categoria: "Comida y Cena", fecha: "20 Oct, 2025", monto: -4.5 },
  { descripcion: "Salario mensual", categoria: "Salario", fecha: "20 Oct, 2025", monto: 5000 },
  { descripcion: "Camiseta nueva", categoria: "Compras", fecha: "19 Oct, 2025", monto: -35 },
  { descripcion: "Gasolina", categoria: "Transporte", fecha: "17 Oct, 2025", monto: -55.2 },
  { descripcion: "Supermercado", categoria: "Comida y Cena", fecha: "15 Oct, 2025", monto: -120.75 },
]);

onMounted(() => {
  const ctx = document.getElementById("gastoCategoriaChart");
  new Chart(ctx, {
    type: "bar",
    data: {
      labels: ["Vivienda", "Comida y Cena", "Transporte", "Compras", "Entretenimiento"],
      datasets: [
        {
          label: "Gastos ($)",
          data: [1500, 200, 55, 35, 20],
          backgroundColor: "#00796B",
          borderRadius: 8,
        },
      ],
    },
    options: {
      responsive: true,
      plugins: { legend: { display: false } },
      scales: { y: { beginAtZero: true } },
    },
  });
});
</script>

<style scoped>
.dashboard {
  background-color: #f9fafb;
  min-height: 100vh;
}
.text-error {
  color: #e53935 !important;
}
.text-success {
  color: #43a047 !important;
}
</style>
