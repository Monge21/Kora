<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-menu-button></ion-menu-button>
        </ion-buttons>
        <ion-title>Transacciones</ion-title>
      </ion-toolbar>
    </ion-header>
    <ion-content>
      <TransaccionAdd></TransaccionAdd>
    </ion-content>
  </ion-page>
</template>

<script>
import {
  IonPage, IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonMenuButton
} from '@ionic/vue';
import TransaccionAdd from '../components/transacciones/TransaccionAdd.vue';

export default {
  // Asegúrate de importar y registrar los componentes
  components: {
    IonPage, IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonMenuButton, TransaccionAdd
  }
}
</script>

<style>

</style>