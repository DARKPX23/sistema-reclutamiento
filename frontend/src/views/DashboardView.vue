<template>
  <div class="relative overflow-hidden min-h-screen bg-slate-950 text-slate-100 py-12 px-4 sm:px-6 lg:px-8">
    <!-- Luces de fondo (Cyber Glows) -->
    <div class="absolute top-10 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[140px] pointer-events-none"></div>
    <div class="absolute bottom-10 right-10 w-96 h-96 bg-pink-500/10 rounded-full blur-[120px] pointer-events-none"></div>

    <div class="max-w-7xl mx-auto relative z-10 space-y-10">
      
      <!-- ENCABEZADO DEL CENTRO DE COMANDO -->
      <header class="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-800 pb-8">
        <div>
          <div class="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-purple-400 mb-2">
            <span class="w-2 h-2 rounded-full bg-purple-500 animate-pulse"></span>
            SISTEMA DE MONITOREO DE TALENTO • EN VIVO
          </div>
          <h1 class="text-4xl font-black tracking-tight">
            NÚCLEO <span class="bg-gradient-to-r from-purple-400 via-pink-500 to-indigo-400 bg-clip-text text-transparent">RRHH</span>
          </h1>
        </div>
        
        <!-- Estado de la base de datos (Estilo holograma) -->
        <div class="bg-slate-900/60 border border-purple-500/30 rounded-2xl p-4 flex items-center gap-4 backdrop-blur-md">
          <div class="w-10 h-10 bg-purple-500/10 rounded-xl flex items-center justify-center text-xl text-purple-400 animate-spin-slow">
            ⚙️
          </div>
          <div>
            <div class="text-xs text-slate-400">Estado del Servidor</div>
            <div class="text-sm font-mono font-bold text-emerald-400">ONLINE (PostgreSQL)</div>
          </div>
        </div>
      </header>

      <!-- SECCIÓN 1: TARJETAS DE MÉTRICAS (GLOW CARDS) -->
      <section class="grid grid-cols-1 md:grid-cols-4 gap-6">
        
        <!-- Tarjeta 1: Postulantes -->
        <div class="bg-slate-900/40 border border-slate-800 rounded-3xl p-6 backdrop-blur-md relative overflow-hidden group hover:border-purple-500/40 transition-all duration-300">
          <div class="absolute top-0 right-0 w-24 h-24 bg-purple-500/5 rounded-full blur-2xl group-hover:bg-purple-500/10 transition-colors"></div>
          <p class="text-xs text-slate-400 font-bold uppercase tracking-wider">Postulantes Totales</p>
          <div class="text-4xl font-black mt-2 text-white">1,248</div>
          <div class="mt-4 flex items-center gap-2 text-xs text-emerald-400">
            <span>↑ 12%</span> <span class="text-slate-500">esta semana</span>
          </div>
        </div>

        <!-- Tarjeta 2: Vacantes -->
        <div class="bg-slate-900/40 border border-slate-800 rounded-3xl p-6 backdrop-blur-md relative overflow-hidden group hover:border-pink-500/40 transition-all duration-300">
          <div class="absolute top-0 right-0 w-24 h-24 bg-pink-500/5 rounded-full blur-2xl group-hover:bg-pink-500/10 transition-colors"></div>
          <p class="text-xs text-slate-400 font-bold uppercase tracking-wider">Vacantes Activas</p>
          <div class="text-4xl font-black mt-2 text-pink-400">14</div>
          <div class="mt-4 flex items-center gap-2 text-xs text-slate-400">
            <span class="w-2 h-2 rounded-full bg-pink-500 animate-ping"></span>
            <span>4 reclutamientos críticos</span>
          </div>
        </div>

        <!-- Tarjeta 3: Contrataciones -->
        <div class="bg-slate-900/40 border border-slate-800 rounded-3xl p-6 backdrop-blur-md relative overflow-hidden group hover:border-indigo-500/40 transition-all duration-300">
          <div class="absolute top-0 right-0 w-24 h-24 bg-indigo-500/5 rounded-full blur-2xl group-hover:bg-indigo-500/10 transition-colors"></div>
          <p class="text-xs text-slate-400 font-bold uppercase tracking-wider">Tasa de Aceptación</p>
          <div class="text-4xl font-black mt-2 text-white">84.2%</div>
          <div class="mt-4 w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
            <div class="bg-indigo-500 h-1.5 rounded-full" style="width: 84%"></div>
          </div>
        </div>

        <!-- Tarjeta 4: Días promedio -->
        <div class="bg-slate-900/40 border border-slate-800 rounded-3xl p-6 backdrop-blur-md relative overflow-hidden group hover:border-emerald-500/40 transition-all duration-300">
          <div class="absolute top-0 right-0 w-24 h-24 bg-emerald-500/5 rounded-full blur-2xl group-hover:bg-emerald-500/10 transition-colors"></div>
          <p class="text-xs text-slate-400 font-bold uppercase tracking-wider">Tiempo de Contratación</p>
          <div class="text-4xl font-black mt-2 text-emerald-400">18 <span class="text-sm font-normal text-slate-500">días</span></div>
          <div class="mt-4 flex items-center gap-2 text-xs text-emerald-400">
            <span>↓ 3 días</span> <span class="text-slate-500">promedio global</span>
          </div>
        </div>

      </section>

      <!-- SECCIÓN 2: PIPELINE DE CANDIDATOS EN TIEMPO REAL -->
      <section class="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        <!-- PANEL DE CONTROL IZQUIERDO: POSTULANTES RECIENTES -->
        <div class="lg:col-span-2 bg-slate-900/30 border border-slate-800 rounded-3xl p-6 backdrop-blur-md">
          <div class="flex justify-between items-center mb-6">
            <h3 class="text-lg font-bold flex items-center gap-2">
              <span>📂</span> Expedientes Recientes
            </h3>
            <span class="text-xs bg-purple-500/10 text-purple-400 border border-purple-500/20 px-3 py-1 rounded-full font-mono">
              Filtro: Todos
            </span>
          </div>

          <!-- LISTA DE POSTULANTES -->
          <div class="space-y-4">
            
            <!-- Candidato 1 -->
            <div class="flex flex-col sm:flex-row justify-between sm:items-center gap-4 bg-slate-900/60 border border-slate-800/80 p-4 rounded-2xl hover:border-slate-700/80 transition duration-300">
              <div class="flex items-center gap-4">
                <div class="w-12 h-12 rounded-xl bg-gradient-to-tr from-purple-600 to-pink-500 flex items-center justify-center font-bold text-white shadow-lg shadow-purple-500/10">
                  AM
                </div>
                <div>
                  <h4 class="font-bold text-white">Alex Mercer</h4>
                  <p class="text-xs text-slate-400 font-mono">Senior React & Vue Developer</p>
                </div>
              </div>
              <div class="flex items-center gap-3">
                <span class="bg-purple-500/10 border border-purple-500/20 text-purple-400 text-xs px-3 py-1 rounded-full font-bold">
                  Prueba Técnica
                </span>
                <span class="text-sm text-slate-500 font-mono">Hace 15 min</span>
              </div>
            </div>

            <!-- Candidato 2 -->
            <div class="flex flex-col sm:flex-row justify-between sm:items-center gap-4 bg-slate-900/60 border border-slate-800/80 p-4 rounded-2xl hover:border-slate-700/80 transition duration-300">
              <div class="flex items-center gap-4">
                <div class="w-12 h-12 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-500 flex items-center justify-center font-bold text-white">
                  SK
                </div>
                <div>
                  <h4 class="font-bold text-white">Sarah Connor</h4>
                  <p class="text-xs text-slate-400 font-mono">Cybersecurity Lead</p>
                </div>
              </div>
              <div class="flex items-center gap-3">
                <span class="bg-pink-500/10 border border-pink-500/20 text-pink-400 text-xs px-3 py-1 rounded-full font-bold">
                  Entrevista Final
                </span>
                <span class="text-sm text-slate-500 font-mono">Hace 2 horas</span>
              </div>
            </div>

            <!-- Candidato 3 -->
            <div class="flex flex-col sm:flex-row justify-between sm:items-center gap-4 bg-slate-900/60 border border-slate-800/80 p-4 rounded-2xl hover:border-slate-700/80 transition duration-300">
              <div class="flex items-center gap-4">
                <div class="w-12 h-12 rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-500 flex items-center justify-center font-bold text-white">
                  NR
                </div>
                <div>
                  <h4 class="font-bold text-white">Neo Reeves</h4>
                  <p class="text-xs text-slate-400 font-mono">Junior Node/Express Backend</p>
                </div>
              </div>
              <div class="flex items-center gap-3">
                <span class="bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs px-3 py-1 rounded-full font-bold">
                  Fase de Oferta
                </span>
                <span class="text-sm text-slate-500 font-mono">Ayer</span>
              </div>
            </div>

          </div>
        </div>

        <!-- PANEL DE CONTROL DERECHO: PIPELINE DE FASES -->
        <div class="bg-slate-900/30 border border-slate-800 rounded-3xl p-6 backdrop-blur-md space-y-6">
          <h3 class="text-lg font-bold flex items-center gap-2">
            <span>📊</span> Embudo de Selección
          </h3>
          
          <div class="space-y-4">
            <!-- Fase 1 -->
            <div class="space-y-2">
              <div class="flex justify-between text-xs font-mono font-bold">
                <span>1. RECEPCIÓN DE CV</span>
                <span class="text-purple-400">432 Aplicaciones</span>
              </div>
              <div class="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
                <div class="bg-gradient-to-r from-purple-600 to-purple-400 h-2 rounded-full" style="width: 100%"></div>
              </div>
            </div>

            <!-- Fase 2 -->
            <div class="space-y-2">
              <div class="flex justify-between text-xs font-mono font-bold">
                <span>2. FILTRO DE RRHH</span>
                <span class="text-pink-400">128 Pre-seleccionados</span>
              </div>
              <div class="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
                <div class="bg-gradient-to-r from-pink-600 to-pink-400 h-2 rounded-full" style="width: 60%"></div>
              </div>
            </div>

            <!-- Fase 3 -->
            <div class="space-y-2">
              <div class="flex justify-between text-xs font-mono font-bold">
                <span>3. ENTREVISTAS TÉCNICAS</span>
                <span class="text-blue-400">45 Candidatos</span>
              </div>
              <div class="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
                <div class="bg-gradient-to-r from-blue-600 to-blue-400 h-2 rounded-full" style="width: 30%"></div>
              </div>
            </div>

            <!-- Fase 4 -->
            <div class="space-y-2">
              <div class="flex justify-between text-xs font-mono font-bold">
                <span>4. OFERTA / CONTRATACIÓN</span>
                <span class="text-emerald-400">12 Seleccionados</span>
              </div>
              <div class="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
                <div class="bg-gradient-to-r from-emerald-600 to-emerald-400 h-2 rounded-full" style="width: 10%"></div>
              </div>
            </div>
          </div>

          <!-- MENSAJE INFORMATIVO INTERACTIVO -->
          <div class="bg-slate-900/80 border border-slate-800 p-4 rounded-2xl text-xs text-slate-400 leading-relaxed font-mono">
            💡 <strong class="text-slate-200">Tip de Sistema:</strong> Integra este panel con tus peticiones <code class="bg-slate-950 px-1.5 py-0.5 rounded text-purple-400">axios.get('/api/postulantes')</code> del backend para actualizar el embudo automáticamente.
          </div>
        </div>

      </section>

    </div>
  </div>
</template>

<style scoped>
/* Rotación suave decorativa para el engrane holográfico */
@keyframes spin-slow {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}
.animate-spin-slow {
  animation: spin-slow 15s linear infinite;
}
</style>