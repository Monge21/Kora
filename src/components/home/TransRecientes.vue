<template>
  <ion-card class="tabla-card recent-transactions-card">
    <ion-card-header class="header-card">
      <div>
        <ion-card-title>Transacciones Recientes</ion-card-title>
        <ion-card-subtitle>Estas son tus últimas transacciones.</ion-card-subtitle>
      </div>
      <ion-button fill="outline" size="small" @click="irATransacciones">
        Ver Todas
      </ion-button>
    </ion-card-header>

    <ion-card-content>
      <div class="table-wrapper">
        <table class="tabla-transacciones">
          <thead>
            <tr>
              <th>Descripción</th>
              <th class="ion-hide-sm">Categoría</th>
              <th class="ion-hide-sm">Fecha</th>
              <th>Monto</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="tx in transRecientes" :key="tx.id">
              <td>{{ tx.descripcion }}</td>
              <td class="ion-hide-sm">
                <ion-chip outline color="medium">
                  <ion-icon :icon="tx.categoria.icono || tx.categoria.icon" class="icono-cat"></ion-icon>
                  <ion-label>{{ tx.categoria.nombre }}</ion-label>
                </ion-chip>
              </td>
              <td class="ion-hide-sm">{{ formatearFecha(tx.fecha) }}</td>
              <td :class="tx.tipo === 'Ingreso' ? 'Ingreso' : 'Gasto'">
                <div class="ion-text-end">{{ formatearMoneda(tx.monto, tx.tipo) }}</div>
              </td>
            </tr>
            <tr v-if="!transRecientes.length">
              <td colspan="4" class="sin-resultados">No hay transacciones recientes.</td>
            </tr>
          </tbody>
        </table>
      </div>
    </ion-card-content>
  </ion-card>
</template>


<script>
import {
  IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent, 
  IonButton, IonIcon, IonChip, IonLabel,
} from "@ionic/vue";
import {format} from "date-fns";

export default {
  name: "TransRecientes",
  components: {
    IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent, 
    IonButton, IonIcon, IonChip, IonLabel,
  },
  computed: {
    transRecientes() {
      // Accedemos directamente al store como en AlertasPresu
      const transacciones = this.$store.getters.getTransacciones || [];
      return transacciones.slice(0, 5);
    },
  },
  methods: {
    formatearFecha(fecha) {
      return format(new Date(fecha), "d MMM, yyyy");
    },
    formatearMoneda(valor) {
      return new Intl.NumberFormat("es-SV", { style: "currency", currency: "USD" }).format(valor);
    },
    irATransacciones() {
      this.$router.push("/transacciones");
    },
  },
};
</script>

<style scoped>
.tabla-card {
  margin: 16px;
  --background: var(--ion-color-light, #ffffff);
  box-shadow: 0 1px 4px rgba(0,0,0,0.05);
  border-radius: 0.5rem;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
}

.header-card {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 1.25rem 0.5rem;
}

ion-card-title {
  font-size: 1.125rem;
  font-weight: 600;
  color: var(--ion-color-dark, #000);
}

ion-card-subtitle {
  font-size: 0.875rem;
  color: var(--ion-color-medium, #666);
  margin-top: 0.25rem;
}

.table-wrapper {
  overflow-x: auto;
  margin-top: 12px;
}

.tabla-transacciones {
  width: 100%;
  min-width: 500px;
  border-collapse: collapse;
  table-layout: auto;
  background: var(--ion-color-light, #fff);
  border-radius: 0.5rem;
}

th, td {
  padding: 12px;
  text-align: left;
}

th {
  font-weight: 600;
  background-color: var(--ion-color-step-100, #f4f4f4);
  white-space: nowrap;
}

td {
  border-bottom: 1px solid var(--ion-color-step-100, #eee);
  white-space: nowrap;
}

.Ingreso {
  color: var(--ion-color-success, #1db954);
  font-weight: bold;
}

.Gasto {
  color: var(--ion-color-danger, #e63946);
  font-weight: bold;
}

.sin-resultados {
  text-align: center;
  color: #666;
  padding: 20px;
}

@media (max-width: 576px) {
  .ion-hide-sm {
    display: none !important;
  }
}

</style>
