<template>
  <div class="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-purple-500 selection:text-white">
    <!-- BARRA DE NAVEGACIÓN PREMIUM -->
    <nav class="bg-slate-900/80 backdrop-blur-md border-b border-slate-800 sticky top-0 z-50">
      <div class="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <!-- Logo DARKPX STORE -->
        <router-link to="/" class="flex items-center space-x-3 group">
          <div class="w-10 h-10 bg-gradient-to-tr from-purple-600 to-pink-500 rounded-xl flex items-center justify-center font-black text-white shadow-lg shadow-purple-500/20 group-hover:scale-105 transition-transform">
            DPX
          </div>
          <span class="text-xl font-black tracking-wider bg-gradient-to-r from-white via-slate-200 to-purple-400 bg-clip-text text-transparent group-hover:opacity-90 transition-opacity">
            DARKPX <span class="text-purple-500">STORE</span>
          </span>
        </router-link>
        
        <!-- Enlaces de navegación con indicadores activos elegantes -->
        <div class="hidden md:flex items-center space-x-8 font-medium">
          <router-link to="/" class="text-slate-400 hover:text-white transition relative py-1" active-class="text-purple-400 font-bold">
            Inicio
          </router-link>
          <router-link to="/vacantes" class="text-slate-400 hover:text-white transition relative py-1" active-class="text-purple-400 font-bold">
            Vacantes
          </router-link>
        </div>

        <!-- Acceso RRHH -->
        <div>
          <router-link to="/rrhh" class="relative group overflow-hidden bg-gradient-to-r from-purple-600 to-pink-600 text-white px-5 py-2.5 rounded-xl text-sm font-bold shadow-lg shadow-purple-500/10 hover:shadow-purple-500/30 transition-all duration-300 inline-block">
            <span class="relative z-10 flex items-center gap-2">
              <span>👤</span> Portal RRHH
            </span>
            <div class="absolute inset-0 bg-gradient-to-r from-pink-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </router-link>
        </div>
      </div>
    </nav>

    <!-- INYECCIÓN DINÁMICA DE PÁGINAS -->
    <main class="relative z-10">
      <router-view />
    </main>

    <!-- FOOTER PREMIUM -->
    <footer class="bg-slate-950 border-t border-slate-900 py-16 px-6 mt-24 relative overflow-hidden">
      <div class="absolute inset-0 bg-[radial-gradient(circle_at_bottom,_var(--tw-gradient-stops))] from-purple-900/10 via-transparent to-transparent pointer-events-none"></div>
      <div class="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6 relative z-10">
        <div class="flex items-center space-x-3">
          <div class="w-8 h-8 bg-purple-600 rounded-lg flex items-center justify-center font-black text-white text-xs">
            DPX
          </div>
          <span class="font-extrabold tracking-wider text-white">DARKPX STORE</span>
        </div>
        <p class="text-sm text-slate-500">
          &copy; 2026 DARKPX STORE. Proyecto 4 — Reclutamiento & Selección.
        </p>
      </div>
    </footer>
  </div>
</template>

<style>
/* Estilizamos la barra de scroll para que combine con el modo oscuro */
::-webkit-scrollbar {
  width: 10px;
}
::-webkit-scrollbar-track {
  background: #020617;
}
::-webkit-scrollbar-thumb {
  background: #1e1b4b;
  border-radius: 5px;
}
::-webkit-scrollbar-thumb:hover {
  background: #3b0764;
}
</style>