<template>
  <ion-app>
    <ion-split-pane content-id="main-content" when="xl">
      <ion-menu content-id="main-content" side="start" type="overlay">

        <ion-header class="sidebar-header">
          <ion-toolbar>
            <div class="logo-container">
              <ion-icon name="wallet-outline" class="logo"></ion-icon>
              <ion-title>Kora</ion-title>
            </div>
          </ion-toolbar>
        </ion-header>

        <ion-content class="sidebar-content">
          <ion-list class="menu">
            
            <ion-menu-toggle auto-hide="false">
              <ion-item router-link="/" lines="none" detail="false" class="menu-item">
                <ion-icon slot="start" name="grid-outline"></ion-icon>
                <ion-label>Panel Principal</ion-label>
              </ion-item>
            </ion-menu-toggle>

            <ion-menu-toggle auto-hide="false">
              <ion-item router-link="/transacciones" lines="none" detail="false" class="menu-item">
                <ion-icon slot="start" name="swap-horizontal-outline"></ion-icon>
                <ion-label>Transacciones</ion-label>
              </ion-item>
            </ion-menu-toggle>

            <ion-menu-toggle auto-hide="false">
              <ion-item router-link="/metas" lines="none" detail="false" class="menu-item">
                <ion-icon slot="start" name="medal-outline"></ion-icon>
                <ion-label>Metas de Ahorro</ion-label>
              </ion-item>
            </ion-menu-toggle>

            <ion-menu-toggle auto-hide="false">
              <ion-item router-link="/recomendaciones" lines="none" detail="false" class="menu-item">
                <ion-icon slot="start" name="sparkles-outline"></ion-icon>
                <ion-label>Asesor IA</ion-label>
              </ion-item>
            </ion-menu-toggle>

          </ion-list>
        </ion-content>

        <ion-footer class="sidebar-footer">
          <ion-menu-toggle auto-hide="false">
            <ion-item router-link="/ajustes" lines="none" detail="false" class="menu-item">
              <ion-icon slot="start" name="settings-outline"></ion-icon>
              <ion-label>Configuración</ion-label>
            </ion-item>
          </ion-menu-toggle>
        </ion-footer>
      </ion-menu>
      <ion-router-outlet id="main-content" />
    </ion-split-pane>
  </ion-app>
</template>

<script>
// Asegúrate de importar todos los componentes nuevos si los agregas
import {
  IonApp, IonSplitPane, IonMenu, IonHeader, IonToolbar, IonTitle,
  IonContent, IonFooter, IonList, IonItem, IonLabel, IonIcon,
  IonRouterOutlet, IonMenuToggle // Necesario para cerrar el menú al navegar
} from '@ionic/vue'

export default {
  name: 'App',
  components: {
    IonApp, IonSplitPane, IonMenu, IonHeader, IonToolbar, IonTitle,
    IonContent, IonFooter, IonList, IonItem, IonLabel, IonIcon,
    IonRouterOutlet, IonMenuToggle
  }
}
</script>
<style scoped>
/* Colores de la paleta */
:root {
  --ion-color-sidebar-active: #007bff; /* Color de fondo del ítem activo */
}

/* ===== Estilos Globales del Sidebar ===== */
ion-menu {
  --background: #21507d;
}

.sidebar-header ion-toolbar {
  --background: #21507d;
  --border-width: 0; /* Remover la línea inferior por defecto */
}

/* Contenedor de Logo y Título */
.logo-container {
  display: flex;
  align-items: center;
  padding: 1rem 1.5rem; /* Margen para todo el logo/título */
}

.logo {
  font-size: 1.8rem;
  color: #ffffff;
  margin-right: 0.8rem;
}

ion-title {
  color: #ffffff;
  font-size: 1.3rem;
  font-weight: 600;
  padding: 0; /* Remover padding extra */
}

.sidebar-content {
  --background: #143657;
}

/* ===== Estilos de los Ítems del Menú ===== */
ion-list.menu {
  padding: 0; /* Remover padding superior por defecto */
}

.menu-item {
  --background: #143657;
  --color: #ffffff;
  /* Ajusta el padding para que coincida con el diseño de tu imagen */
  --padding-start: 1.5rem; 
  --inner-padding-end: 1.5rem;
  
  transition: background 0.2s, color 0.2s;
  font-weight: 500;
}

/* Estilo para el ítem activo (simulado con la clase .active) */
.menu-item.active {
  --background: #21507d;
  color: #ffffff;
}

/* Estilo al pasar el mouse (hover) */
.menu-item:hover {
  --background: #21507d;
}

/* Estilo para los iconos del menú */
.menu-item ion-icon {
  color: #ffffff;
  font-size: 1.4rem;
  margin-right: 1rem;
}

/* ===== Estilos del Footer (Perfil) ===== */
.sidebar-footer {
  --background: #143657;
  padding-top: 0.5rem;
  /* Línea divisoria, más sutil */
  border-top: 1px solid rgba(255, 255, 255, 0.1);
}

.footer-label {
  display: block;
  color: rgba(255, 255, 255, 0.6); /* Color más tenue para el texto 'Configuración' */
  font-size: 0.85rem;
  padding: 0.5rem 1.5rem; /* Padding para que esté alineado */
  margin-top: 0.5rem;
  font-weight: 500;
}

</style>










