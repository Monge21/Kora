<template>
  <ion-card class="alerts-card">
    <ion-card-header>
      <ion-card-title>Estado del Presupuesto y Alertas</ion-card-title>
      <ion-card-subtitle>
        Mantente al tanto de tus gastos más importantes
      </ion-card-subtitle>
    </ion-card-header>

    <ion-card-content>
      <div v-if="alertasAltas.length > 0" class="cards-container">
        <ion-card v-for="(item, i) in alertasAltas" :key="i" class="alert-card">
          <ion-card-header class="card-header">
            <div class="title-icon-wrapper"> 
              <ion-icon
                :icon="item.porcentaje > 100 ? 'alert-circle' : 'warning'"
                :color="item.porcentaje > 100 ? 'danger' : 'warning'"
                class="alert-icon-inline" 
              ></ion-icon>
              <ion-card-title>
                {{ item.porcentaje > 100 ? '¡Presupuesto excedido!' : '¡Cerca del límite!' }}
              </ion-card-title>
            </div>
          </ion-card-header>
          <ion-card-content>
            <p>
              Has gastado <b>{{ formatCurrency(item.gastado) }}</b> de tu límite de
              <b>{{ formatCurrency(item.limite) }}</b> en <b>{{ item.categoria }}</b>.
            </p>
            <ion-progress-bar
              :value="Math.min(item.porcentaje / 100, 1)"
              :color="item.porcentaje > 100 ? 'danger' : 'warning'"
            ></ion-progress-bar>
          </ion-card-content>
        </ion-card>
      </div>

      <ion-card v-else class="alert-card-ok">
        <ion-card-header>
          <div class="title-icon-wrapper">
            <ion-icon icon="checkmark-circle" color="success" class="alert-icon-inline"></ion-icon>
            <ion-card-title>¡Todo en orden!</ion-card-title>
          </div>
        </ion-card-header>
        <ion-card-content>
          <p>Estás dentro de tus límites de presupuesto. ¡Sigue así!</p>
        </ion-card-content>
      </ion-card>
    </ion-card-content>
  </ion-card>
</template>

<script>
import { IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent, IonProgressBar, IonIcon } from "@ionic/vue";

export default {
  name: "AlertasPresu",
  components: { IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent, IonProgressBar, IonIcon },
  computed: {
    alertasAltas() {
      const presupuesto = this.$store.getters.getPresupuesto;
      return presupuesto.gastos
        .map((gasto) => ({
          ...gasto,
          porcentaje: (gasto.gastado / gasto.limite) * 100,
        }))
        .filter((gasto) => gasto.porcentaje >= 90);
    },
  },
  methods: {
    formatCurrency(valor) {
      return new Intl.NumberFormat("es-SV", {
        style: "currency",
        currency: "USD",
      }).format(valor);
    },
  },
};
</script>

<style scoped>
.alerts-card {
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
  flex-direction: column;
  gap: 12px;
  margin-top: 12px;
}

.alert-card, .alert-card-ok {
  --background: var(--ion-color-light, #ffffff);
  box-shadow: 0 1px 3px rgba(0,0,0,0.05);
  border-radius: 0.5rem;
  padding: 12px;
}

.card-header {
  padding-bottom: 0;
}

.title-icon-wrapper {
  display: flex;
  align-items: center;
  gap: 8px;
}

.alert-icon-inline {
  font-size: 1.4em;
}

ion-progress-bar {
  margin-top: 8px;
  height: 6px;
  border-radius: 4px;
}

p {
  margin: 4px 0;
  font-size: 0.9rem;
}
</style>





