import { createStore} from 'vuex'
import { subDays } from 'date-fns'

interface Gasto {
  categoria: string
  gastado: number
  limite: number
}

interface Transaccion {
  id: string
  fecha: string
  descripcion: string
  monto: number
  tipo: 'Gasto' | 'Ingreso'
  categoria: { id: string; nombre: string}
}

interface Meta {
  id: string
  nombre: string
  montoAlcanzar: number
  montoActual: number
}

interface Categoria {
  id: string
  nombre: string
}

interface Presupuesto {
  ingreso: number
  gastos: Gasto[]
}

interface State {
  categorias: Categoria[]
  transacciones: Transaccion[]
  metas: Meta[]
  presupuesto: Presupuesto
}

export default createStore<State>({
  state: {
    categorias: [
      { id: 'cat1', nombre: 'Comida y Cena'},
      { id: 'cat2', nombre: 'Compras' },
      { id: 'cat3', nombre: 'Vivienda' },
      { id: 'cat4', nombre: 'Transporte' },
      { id: 'cat5', nombre: 'Entretenimiento' },
      { id: 'cat6', nombre: 'Salud' },
      { id: 'cat7', nombre: 'Educación'},
      { id: 'cat8', nombre: 'Viajes' },
    ],
    transacciones: [
      {
        id: 'txn1',
        fecha: subDays(new Date(), 2).toISOString(),
        descripcion: 'Café de la mañana',
        monto: 4.5,
        tipo: 'Gasto',
        categoria: { id: 'cat1', nombre: 'Comida y Cena' },
      },
      {
        id: "txn2",
        fecha: subDays(new Date(), 2).toISOString(),
        descripcion: "Salario mensual",
        monto: 5000,
        tipo: "Ingreso",
        categoria: { id: "cat-Ingreso", nombre: "Salario"},
      },
      {
        id: "txn3",
        fecha: subDays(new Date(), 3).toISOString(),
        descripcion: "Camiseta nueva",
        monto: 35.0,
        tipo: "Gasto",
        categoria: { id: "cat2", nombre: "Compras" },
      },
      {
        id: "txn4",
        fecha: subDays(new Date(), 5).toISOString(),
        descripcion: "Gasolina",
        monto: 55.2,
        tipo: "Gasto",
        categoria: { id: "cat4", nombre: "Transporte"},
      },
      {
        id: "txn5",
        fecha: subDays(new Date(), 7).toISOString(),
        descripcion: "Supermercado",
        monto: 120.75,
        tipo: "Gasto",
        categoria: { id: "cat1", nombre: "Comida y Cena"},
      },
      {
        id: "txn6",
        fecha: subDays(new Date(), 10).toISOString(),
        descripcion: "Entradas de cine",
        monto: 25.0,
        tipo: "Gasto",
        categoria: { id: "cat5", nombre: "Entretenimiento" },
      },
      {
        id: "txn7",
        fecha: subDays(new Date(), 12).toISOString(),
        descripcion: "Alquiler",
        monto: 1500,
        tipo: "Gasto",
        categoria: { id: "cat3", nombre: "Vivienda"},
      },
    ],
    metas: [
      { id: 'meta1', nombre: 'Vacaciones en Hawái', montoAlcanzar: 5000, montoActual: 1250 },
      { id: 'meta2', nombre: 'Portátil Nuevo', montoAlcanzar: 2000, montoActual: 1800 },
      { id: 'meta3', nombre: 'Fondo de Emergencia', montoAlcanzar: 10000, montoActual: 4500 },
    ],
    presupuesto: {
      ingreso: 5000,
      gastos: [
        { categoria: 'Comida y Cena', limite: 500, gastado: 280 },
        { categoria: 'Compras', limite: 400, gastado: 385 },
        { categoria: 'Transporte', limite: 250, gastado: 150 },
        { categoria: 'Entretenimiento', limite: 150, gastado: 100 },
        { categoria: 'Vivienda', limite: 1600, gastado: 1500 },
      ],
    },
  },
  getters: {
    getTransacciones: (state) => state.transacciones,
    getMetas: (state) => state.metas,
    getPresupuesto: (state) => state.presupuesto,
    getCategorias: (state) => state.categorias,
  },
  mutations: {
    addTransaccion(state, transaccion: Transaccion) {
      state.transacciones.unshift(transaccion)
    },
    addMeta(state, meta: Meta) {
      state.metas.push(meta)
    },
  },
  actions: {
    addTransaccion({ commit }, transaccion: Omit<Transaccion, 'id'>) {
      const newTransaccion: Transaccion = {
        ...transaccion,
        id: `txn${Date.now()}`,
      }
      commit('addTransaccion', newTransaccion)
      return newTransaccion
    },
    addMeta({ commit }, meta: Omit<Meta, 'id'>) {
      const newMeta: Meta = {
        ...meta,
        id: `meta${Date.now()}`,
      }
      commit('addMeta', newMeta)
      return newMeta
    },
  },
  modules: {
  }
});



