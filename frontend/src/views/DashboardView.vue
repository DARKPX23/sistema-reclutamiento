<script setup>
import { ref } from 'vue'

const vacantes = [
  {
    id: 1,
    titulo: 'Desarrollador Jr',
    departamento: 'Sistemas',
    estado: 'abierta',
    fecha_publicacion: '2026-06-01',
    candidatos: [
      { nombre: 'Ana Lopez Garcia', correo: 'ana.lopez@gmail.com', telefono: '2221234567', etapa: 'Recepción', estado: 'activa' },
      { nombre: 'Carlos Ramirez Torres', correo: 'carlosrt@hotmail.com', telefono: '2227654321', etapa: 'Entrevista', estado: 'activa' },
      { nombre: 'Maria Fernanda Diaz', correo: 'mafer.diaz@gmail.com', telefono: '2223456789', etapa: 'Prueba técnica', estado: 'activa' },
      { nombre: 'Jorge Hernandez Cruz', correo: 'jorgehc@outlook.com', telefono: '2229876543', etapa: 'Entrevista', estado: 'rechazada' },
      { nombre: 'Lucia Morales Vega', correo: 'lucia.mv@gmail.com', telefono: '2225551234', etapa: 'Oferta', estado: 'activa' }
    ]
  },
  {
    id: 2,
    titulo: 'Analista de Datos',
    departamento: 'Sistemas',
    estado: 'abierta',
    fecha_publicacion: '2026-06-10',
    candidatos: [
      { nombre: 'Pedro Sanchez Rios', correo: 'pedro.sr@gmail.com', telefono: '2224445678', etapa: 'Recepción', estado: 'activa' },
      { nombre: 'Sofia Castillo Luna', correo: 'sofi.castillo@hotmail.com', telefono: '2226667890', etapa: 'Entrevista', estado: 'activa' },
      { nombre: 'Maria Fernanda Diaz', correo: 'mafer.diaz@gmail.com', telefono: '2223456789', etapa: 'Recepción', estado: 'activa' }
    ]
  },
  {
    id: 3,
    titulo: 'Auxiliar Contable',
    departamento: 'Finanzas',
    estado: 'abierta',
    fecha_publicacion: '2026-06-15',
    candidatos: [
      { nombre: 'Diego Torres Mendez', correo: 'diegotm@gmail.com', telefono: '2228881122', etapa: 'Prueba técnica', estado: 'activa' },
      { nombre: 'Valeria Gomez Pina', correo: 'vale.gomez@outlook.com', telefono: '2223332211', etapa: 'Recepción', estado: 'rechazada' }
    ]
  },
  {
    id: 4,
    titulo: 'Diseñador UX',
    departamento: 'Marketing',
    estado: 'cerrada',
    fecha_publicacion: '2026-05-20',
    candidatos: [
      { nombre: 'Ricardo Flores Soto', correo: 'ricardo.fs@gmail.com', telefono: '2227778899', etapa: 'Oferta', estado: 'contratado' },
      { nombre: 'Lucia Morales Vega', correo: 'lucia.mv@gmail.com', telefono: '2225551234', etapa: 'Entrevista', estado: 'rechazada' }
    ]
  }
]

// las 4 etapas del proceso de seleccion
const etapas = ['Recepción', 'Entrevista', 'Prueba técnica', 'Oferta']

// aqui se guardan los ids de las vacantes que tienen su tabla abierta
const abiertas = ref([])

// cuenta candidatos activos en una etapa de una vacante
function contarEtapa(vacante, etapa) {
  let contador = 0
  for (const c of vacante.candidatos) {
    if (c.etapa === etapa && c.estado === 'activa') {
      contador++
    }
  }
  return contador
}

// cuenta candidatos por estado (rechazada o contratado)
function contarEstado(vacante, estado) {
  let contador = 0
  for (const c of vacante.candidatos) {
    if (c.estado === estado) {
      contador++
    }
  }
  return contador
}

// tasa de conversion = contratados entre total de postulaciones
function tasaConversion(vacante) {
  const total = vacante.candidatos.length
  if (total === 0) return 0
  return ((contarEstado(vacante, 'contratado') / total) * 100).toFixed(1)
}

// abre o cierra la tabla de candidatos de una vacante
function verCandidatos(id) {
  if (abiertas.value.includes(id)) {
    abiertas.value = abiertas.value.filter(v => v !== id)
  } else {
    abiertas.value.push(id)
  }
}
</script>

<template>
  <div class="max-w-4xl mx-auto px-6 py-12">
    <h1 class="text-3xl font-bold text-slate-800 mb-2">Panel de Control de Recursos Humanos</h1>
    <p class="text-slate-600 mb-8">Vista consolidada de postulaciones por vacante</p>

    <!-- una tarjeta por cada vacante -->
    <div v-for="v in vacantes" :key="v.id" class="bg-white border border-slate-200 rounded-xl p-6 mb-6 shadow-sm">

      <div class="flex justify-between items-center">
        <div>
          <h2 class="text-xl font-bold text-slate-800">{{ v.titulo }}</h2>
          <p class="text-sm text-slate-500">{{ v.departamento }} · Publicada: {{ v.fecha_publicacion }}</p>
        </div>
        <span
          class="px-3 py-1 rounded-full text-xs font-bold"
          :class="v.estado === 'abierta' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'">
          {{ v.estado.toUpperCase() }}
        </span>
      </div>

      <!-- contadores por etapa -->
      <div class="grid grid-cols-2 md:grid-cols-6 gap-3 mt-5">
        <div v-for="etapa in etapas" :key="etapa" class="bg-slate-50 border border-slate-200 rounded-lg p-3 text-center">
          <p class="text-2xl font-bold text-slate-700">{{ contarEtapa(v, etapa) }}</p>
          <p class="text-xs text-slate-500 mt-1">{{ etapa }}</p>
        </div>
        <div class="bg-red-50 border border-red-200 rounded-lg p-3 text-center">
          <p class="text-2xl font-bold text-red-600">{{ contarEstado(v, 'rechazada') }}</p>
          <p class="text-xs text-slate-500 mt-1">Rechazados</p>
        </div>
        <div class="bg-green-50 border border-green-200 rounded-lg p-3 text-center">
          <p class="text-2xl font-bold text-green-600">{{ contarEstado(v, 'contratado') }}</p>
          <p class="text-xs text-slate-500 mt-1">Contratados</p>
        </div>
      </div>

      <p class="text-sm text-slate-600 mt-4">
        Total de postulaciones: <b>{{ v.candidatos.length }}</b> ·
        Tasa de conversión: <b>{{ tasaConversion(v) }}%</b>
      </p>

      <button
        @click="verCandidatos(v.id)"
        class="mt-4 bg-slate-700 hover:bg-slate-800 text-white text-sm px-4 py-2 rounded-lg">
        {{ abiertas.includes(v.id) ? 'Ocultar candidatos' : 'Ver candidatos' }}
      </button>

      <!-- tabla de candidatos (solo se muestra si esta abierta) -->
      <div v-if="abiertas.includes(v.id)" class="mt-4 overflow-x-auto">
        <table class="w-full text-sm">
          <thead>
            <tr class="bg-slate-700 text-white text-left">
              <th class="p-2">Nombre</th>
              <th class="p-2">Correo</th>
              <th class="p-2">Teléfono</th>
              <th class="p-2">Etapa actual</th>
              <th class="p-2">Estado</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="c in v.candidatos" :key="c.correo + v.id" class="border-b border-slate-200 even:bg-slate-50">
              <td class="p-2">{{ c.nombre }}</td>
              <td class="p-2">{{ c.correo }}</td>
              <td class="p-2">{{ c.telefono }}</td>
              <td class="p-2">{{ c.etapa }}</td>
              <td class="p-2">{{ c.estado }}</td>
            </tr>
          </tbody>
        </table>
      </div>

    </div>
  </div>
</template>
