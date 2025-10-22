<template> 
  <ion-content class="ion-padding">
    <!-- Filtros -->
    <div class="filters">
      <ion-input
        v-model="filtroDescripcion"
        placeholder="Filtrar descripciones..."
        class="filter-input"
      ></ion-input>

      <!-- FILTRO DE CATEGORÍA CORREGIDO -->
      <select v-model="filtroCategoria" class="custom-select">
        <option value="all">Todas las categorías</option>
        <option v-for="cat in categoriasStore" :key="cat.nombre" :value="cat.nombre">
          {{ cat.nombre }}
        </option>
      </select>


      <ion-button color="success" @click="abrirModal" class="add-btn">
        <ion-icon slot="start" name="add-circle-outline"></ion-icon>
        Añadir Transacción
      </ion-button>
    </div>

    <!-- Tabla -->
    <ion-card class="tabla-card">
      <ion-card-content>
        <table class="tabla-transacciones">
          <thead>
            <tr>
              <th>Descripción</th>
              <th>Categoría</th>
              <th>Fecha</th>
              <th>Tipo</th>
              <th>Monto</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="(item, index) in transaccionesFiltradas"
              :key="index"
            >
              <td>{{ item.descripcion }}</td>
              <td>
                <ion-chip outline color="medium">
                  <!-- ASUMIENDO que item.categoria.icono es la propiedad correcta para el ícono -->
                  <ion-icon :icon="item.categoria.icono" class="icono-cat"></ion-icon>
                  <ion-label>{{ item.categoria.nombre }}</ion-label>
                </ion-chip>
              </td>
              <td>{{ formatearFecha(item.fecha) }}</td>
              <td>
                <ion-badge
                  :color="item.tipo === 'Ingreso' ? 'success' : 'danger'"
                >
                  {{ item.tipo }}
                </ion-badge>
              </td>
              <td :class="item.tipo === 'Ingreso' ? 'Ingreso' : 'Gasto'">
                {{ formatearMoneda(item.monto, item.tipo) }}
              </td>
            </tr>
            <tr v-if="!transaccionesFiltradas.length">
              <td colspan="5" class="sin-resultados">Sin resultados</td>
            </tr>
          </tbody>
        </table>
      </ion-card-content>
    </ion-card>

    <!-- Modal -->
    <ion-modal :is-open="mostrarModal" @didDismiss="cerrarModal">
      <ion-header>
        <ion-toolbar color="light">
          <ion-title>Añadir Transacción</ion-title>
          <ion-buttons slot="end">
            <ion-button @click="cerrarModal">✕</ion-button>
          </ion-buttons>
        </ion-toolbar>
      </ion-header>

      <ion-content class="ion-padding modal-content">
        <p class="descripcion-modal">
          Registra un nuevo ingreso o gasto para llevar un control de tus finanzas.
        </p>

        <ion-item>
          <ion-label position="stacked">Descripción</ion-label>
          <ion-input v-model="nueva.descripcion" placeholder="Ej. Supermercado"></ion-input>
        </ion-item>

        <ion-item>
          <ion-label position="stacked">Monto</ion-label>
          <ion-input type="number" v-model.number="nueva.monto"></ion-input>
        </ion-item>

        <div class="tipo-cat">
          <!-- Select de tipo -->
          <select v-model="nueva.tipo" class="custom-select">
            <option disabled value="">Selecciona tipo</option>
            <option v-for="tipo in tipos" :key="tipo.nombre" :value="tipo.nombre">
              {{ tipo.nombre }}
            </option>
          </select>
          <!-- Select de categoría -->
          <select v-model="nueva.categoria" class="custom-select">
            <option disabled value="">Selecciona categoría</option>
            <option v-for="cat in categoriasStore" :key="cat.id" :value="cat">
              {{ cat.nombre }}
            </option>
          </select>
        </div>

        <ion-item>
          <ion-label position="stacked">Fecha de Transacción</ion-label>
          <ion-datetime-button datetime="fechaTrans"></ion-datetime-button>
          <ion-modal keep-contents-mounted="true">
            <ion-datetime
              id="fechaTrans"
              presentation="date"
              v-model="nueva.fecha"
            ></ion-datetime>
          </ion-modal>
        </ion-item>

        <ion-button expand="block" color="success" @click="agregarTransaccion">
          Añadir Transacción
        </ion-button>
      </ion-content>
    </ion-modal>
  </ion-content>
</template>

<script>
import {
  IonHeader, IonToolbar, IonTitle, IonContent,
  IonCard, IonCardContent, IonInput, IonButton, IonIcon,
  IonBadge, IonChip, IonLabel, IonModal, IonItem,
  IonDatetime, IonDatetimeButton, IonButtons,
  // Necesitas IonPage si este componente fuera la página, pero como asumo que es un subcomponente, no lo incluyo.
} from "@ionic/vue";
import { addCircleOutline } from 'ionicons/icons'; // Importar el ícono si no está globalmente disponible

export default {
  name: "TransaccionAdd",
  components: {
    IonHeader, IonToolbar, IonTitle, IonContent,
    IonCard, IonCardContent, IonInput, IonButton, IonIcon,
    IonBadge, IonChip, IonLabel, IonModal, IonItem,
    IonDatetime, IonDatetimeButton, IonButtons
  },
  setup() {
      // Devolver los íconos si usas setup (opcional, si usas Composition API)
      return { addCircleOutline }; 
  },
  data() {
    return {
      mostrarModal: false,
      filtroDescripcion: "",
      filtroCategoria: "all",
      tipos: [
      { nombre: "Ingreso" },
      { nombre: "Gasto" }],
      nueva: {
        descripcion: "",
        monto: 0,
        tipo: "",
        // Aquí guardaremos el OBJETO de categoría completo {nombre, icono}
        categoria: "", 
        fecha: new Date().toISOString().substring(0, 10), // Formato YYYY-MM-DD
      },
      // Eliminamos el array 'categorias' del data, ya que lo obtenemos del store
    };
  },
  computed: {
    // 1. Obtener Transacciones del store
    transacciones() {
      // ASUMO que tienes un getter llamado 'getTransacciones'
      return this.$store.getters.getTransacciones || []; 
    },
    // 2. Obtener Categorías del store
    categoriasStore() {
      // ASUMO que tienes un getter llamado 'getCategorias' que devuelve un array de objetos: 
      // [{ nombre: "Comida", icono: "fast-food" }, ...]
      return this.$store.getters.getCategorias || []; 
    },
    tiposStore() {
      // Asume que tienes un getter que devuelve los tipos
    return this.$store.getters.getTipos || [];
    },
    // 3. Lógica de Filtrado Corregida
    transaccionesFiltradas() {
      return this.transacciones.filter((t) => {
        // 1. Filtrar por Descripción
        const filtroDesc = this.filtroDescripcion
          ? t.descripcion.toLowerCase().includes(this.filtroDescripcion.toLowerCase())
          : true;
          
        // 2. Filtrar por Categoría (usando el nombre)
        let filtroCat = true;
        if (this.filtroCategoria !== "all") {
            // Comparamos el nombre de la categoría de la transacción con el filtro
            filtroCat = t.categoria.nombre === this.filtroCategoria;
        }

        return filtroDesc && filtroCat;
      });
    },
  },
  methods: {
    abrirModal() {
      this.mostrarModal = true;
    },
    cerrarModal() {
      this.mostrarModal = false;
      this.resetForm();
    },
    formatearMoneda(valor, tipo) {
      const cantidad = new Intl.NumberFormat("es-SV", {
        style: "currency",
        currency: "USD",
      }).format(valor);
      return tipo === "Ingreso" ? `${cantidad}` : `${cantidad}`; // Eliminé el signo, el color ya lo indica
    },
    formatearFecha(fecha) {
      const d = new Date(fecha);
      return d.toLocaleDateString("es-SV", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      });
    },
    agregarTransaccion() {
      if (!this.nueva.descripcion || !this.nueva.monto || !this.nueva.categoria) {
        // Aquí podrías mostrar un toast o alerta
        console.error("Faltan datos para la transacción.");
        return;
      }

      // La nueva transacción ya tiene el OBJETO de categoría completo
      this.$store.dispatch("addTransaccion", { ...this.nueva });
      this.cerrarModal();
    },
    resetForm() {
      this.nueva = {
        descripcion: "",
        monto: 0,
        tipo: "",
        categoria: "", // Resetear a null
        fecha: new Date().toISOString().substring(0, 10),
      };
    },
  },
};
</script>

<style scoped>
/* Los estilos permanecen igual, ya que tu layout CSS estaba bien para la estructura. */
.filters {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 20px;
}

.filter-input,
.custom-select { /* Usar custom-select en lugar de filter-select */
  flex: 1;
  min-width: 180px;
}

.add-btn {
  height: 45px;
  border-radius: 10px;
}

.tabla-card {
  overflow-x: auto;
}

.tabla-transacciones {
   width: 100%;
  min-width: 500px; /* Mantener mínimo ancho para scroll horizontal */
  border-collapse: collapse;
  table-layout: auto; /* Que se adapte al contenido */
}

th {
  text-align: left;
  padding: 12px;
  background-color: var(--ion-color-light); /* Usar variable de color Ionic */
  font-weight: 600;
}

td {
  padding: 12px;
  border-bottom: 1px solid var(--ion-color-step-100, #eee);
  white-space: nowrap; /* Evitar que el contenido de la celda se rompa */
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

.modal-content {
  max-width: 500px;
  margin: auto;
}

.tipo-cat {
  display: flex;
  gap: 10px;
  margin-top: 10px;
}

.tipo-item, .cat-item {
    flex: 1;
}

.descripcion-modal {
  margin-bottom: 15px;
  color: #555;
  font-size: 0.95rem;
}
.custom-select {
  width: 100%;
  padding: 8px 12px;
  border-radius: 8px;
  border: 1px solid #dcdcdc;
  background-color: #fff;
  font-size: 15px;
  color: #333;
}
</style>


