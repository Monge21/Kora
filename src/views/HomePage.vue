<template>
  <ion-page>
    <ion-header>
      <ion-toolbar color="light">
        <ion-buttons slot="start">
          <ion-menu-button></ion-menu-button> 
        </ion-buttons>
        <ion-title class="text-primary font-weight-bold">Panel Principal</ion-title>
      </ion-toolbar>
    </ion-header>
    
    <ion-content :fullscreen="true">
      <dashboard-c></dashboard-c>
    </ion-content>
  </ion-page>
</template>

<script>
import { 
  IonPage, 
  IonHeader, 
  IonToolbar, 
  IonTitle, 
  IonContent, 
  IonButtons, 
  IonMenuButton 
} from '@ionic/vue';

//import ResumenGeneral from '@/components/home/ResumenGeneral.vue';
//import GraficaGastos from '@/components/home/GraficaGastos.vue';
//import AlertasPresu from '@/components/home/AlertasPresu.vue';
//import TransRecientes from '@/components/home/TransRecientes.vue';
import DashboardC from '@/components/home/DashboardC.vue';

export default {
  name: 'HomePage',
  components: {
    IonPage,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonButtons,
    IonMenuButton,
    DashboardC,
    
  },
};
</script>

