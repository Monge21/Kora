<template>
  <ion-card class="summary-card">
    <ion-card-header>
      <ion-card-title>Resumen General</ion-card-title>
      <ion-card-subtitle>
        Estado actual de tus ingresos, gastos y ahorro
      </ion-card-subtitle>
    </ion-card-header>

    <ion-card-content>
      <div class="cards-container">
        <ion-card v-for="(item, index) in datosResumen" :key="index" class="summary-item-card">
          <ion-card-header class="item-header">
            <ion-card-title>{{ item.title }}</ion-card-title>
            <ion-icon :icon="item.icon" class="icon"></ion-icon>
          </ion-card-header>
          <ion-card-content>
            <p class="valor">{{ formatCurrency(item.valor) }}</p>
          </ion-card-content>
        </ion-card>
      </div>
    </ion-card-content>
  </ion-card>
</template>

<script>
import { IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonCardSubtitle, IonIcon } from "@ionic/vue";

export default {
  name: "ResumenGeneral",
  components: { IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonCardSubtitle, IonIcon },
  data() {
    return {
      datosResumen: [],
    };
  },
  computed: {
    transacciones() {
      return this.$store.getters.getTransacciones;
    },
  },
  methods: {
    calcular() {
      const totalIngreso = this.transacciones
        .filter(t => t.tipo === "Ingreso")
        .reduce((sum, t) => sum + t.monto, 0);

      const totalGasto = this.transacciones
        .filter(t => t.tipo === "Gasto")
        .reduce((sum, t) => sum + t.monto, 0);

      const totalNet = totalIngreso - totalGasto;

      this.datosResumen = [
        { title: "Ingresos Totales", valor: totalIngreso, icon: "arrow-up" },
        { title: "Gastos Totales", valor: totalGasto, icon: "arrow-down" },
        { title: "Ahorro Neto", valor: totalNet, icon: "cash" },
      ];
    },
    formatCurrency(valor) {
      return new Intl.NumberFormat("es-SV", {
        style: "currency",
        currency: "USD",
      }).format(valor);
    },
  },
  mounted() {
    this.calcular();
  },
  watch: {
    transacciones: {
      deep: true,
      handler() {
        this.calcular();
      },
    },
  },
};
</script>

<style scoped>
.summary-card {
  margin: 16px;
  --background: var(--ion-color-light, #ffffff);
  box-shadow: 0 1px 4px rgba(0,0,0,0.05);
  border-radius: 0.5rem;
}

ion-card-header {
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

.cards-container {
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
  justify-content: center;
  margin-top: 12px;
}

.summary-item-card {
  flex: 1 1 200px;
  padding: 12px;
  --background: var(--ion-color-light, #ffffff);
  box-shadow: 0 1px 3px rgba(0,0,0,0.05);
  border-radius: 0.5rem;
}

.item-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.icon {
  width: 24px;
  height: 24px;
  color: var(--ion-color-dark);
}

.valor {
  font-weight: 600;
  font-size: 1.5rem;
  text-align: center;
  margin-top: 8px;
}
</style>



