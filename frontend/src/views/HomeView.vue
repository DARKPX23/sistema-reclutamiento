<template>
  <div class="relative overflow-hidden min-h-screen">
    <!-- Luces de fondo decorativas (Glows Cyberpunk) -->
    <div class="absolute top-20 left-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-[120px] pointer-events-none"></div>
    <div class="absolute top-40 right-1/4 w-96 h-96 bg-pink-600/10 rounded-full blur-[120px] pointer-events-none"></div>

    <!-- SECCIÓN HERO (PORTADA PRINCIPAL) -->
    <header class="max-w-7xl mx-auto px-6 pt-24 pb-16 relative z-10">
      <div class="text-center space-y-8 max-w-4xl mx-auto">
        <div class="inline-flex items-center gap-2 bg-purple-500/10 border border-purple-500/30 text-purple-300 px-4 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase">
          🚀 ÚNETE A NUESTRAS FILAS
        </div>
        
        <h1 class="text-5xl md:text-7xl font-black tracking-tight leading-none">
          Define la Siguiente <br class="hidden md:inline" />
          <span class="bg-gradient-to-r from-purple-400 via-pink-500 to-indigo-400 bg-clip-text text-transparent">
            Era del E-Commerce
          </span>
        </h1>
        
        <p class="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
          En <span class="text-white font-semibold">DARKPX STORE</span> no seguimos tendencias, las creamos. Buscamos desarrolladores, diseñadores y estrategas listos para hackear el status quo.
        </p>
        
        <div class="pt-6 flex flex-col sm:flex-row justify-center gap-4">
          <router-link to="/vacantes" class="group bg-white text-slate-950 hover:bg-purple-100 px-8 py-4 rounded-2xl font-black text-center shadow-2xl shadow-white/5 transition duration-300 transform hover:-translate-y-1">
            EXPLORAR VACANTES 
            <span class="inline-block group-hover:translate-x-1 transition-transform">⚡</span>
          </router-link>
        </div>
      </div>
    </header>

    <!-- SECCIÓN: NÚMEROS / DATA -->
    <section class="max-w-7xl mx-auto px-6 py-12">
      <div class="grid grid-cols-2 md:grid-cols-4 gap-6 bg-slate-900/40 border border-slate-800/80 p-8 rounded-3xl backdrop-blur-sm">
        <div class="text-center space-y-1">
          <div class="text-3xl md:text-4xl font-extrabold text-white">4.9★</div>
          <p class="text-xs text-slate-500 uppercase tracking-widest">Glassdoor Score</p>
        </div>
        <div class="text-center space-y-1 border-l border-slate-800">
          <div class="text-3xl md:text-4xl font-extrabold text-purple-400">100%</div>
          <p class="text-xs text-slate-500 uppercase tracking-widest">Remoto / Híbrido</p>
        </div>
        <div class="text-center space-y-1 border-l border-slate-800">
          <div class="text-3xl md:text-4xl font-extrabold text-white">15+</div>
          <p class="text-xs text-slate-500 uppercase tracking-widest">Países</p>
        </div>
        <div class="text-center space-y-1 border-l border-slate-800">
          <div class="text-3xl md:text-4xl font-extrabold text-pink-400">$3.5k+</div>
          <p class="text-xs text-slate-500 uppercase tracking-widest">Bono Anual Tech</p>
        </div>
      </div>
    </section>

    <!-- SECCIÓN: NUESTROS VALORES -->
    <section class="max-w-7xl mx-auto px-6 py-20 relative z-10">
      <div class="text-center mb-16">
        <h2 class="text-3xl md:text-4xl font-black">Por qué trabajar en <span class="text-purple-500">DARKPX</span></h2>
        <p class="text-slate-500 text-sm mt-2">La cultura de alto rendimiento que nos define</p>
      </div>

      <div class="grid md:grid-cols-3 gap-8">
        <!-- Carta 1 -->
        <div class="group bg-slate-900/50 border border-slate-800/80 hover:border-purple-500/50 p-8 rounded-3xl transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-purple-500/5">
          <div class="w-12 h-12 bg-purple-500/10 rounded-2xl flex items-center justify-center text-2xl mb-6 group-hover:scale-110 transition-transform">
            🦾
          </div>
          <h3 class="text-xl font-bold text-white mb-2">Autonomía Extrema</h3>
          <p class="text-slate-400 text-sm leading-relaxed">
            Aquí nadie te vigila las horas. Confiamos en tu talento. Define tus tiempos y trabaja bajo tus propias reglas para cumplir los objetivos.
          </p>
        </div>

        <!-- Carta 2 -->
        <div class="group bg-slate-900/50 border border-slate-800/80 hover:border-pink-500/50 p-8 rounded-3xl transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-pink-500/5">
          <div class="w-12 h-12 bg-pink-500/10 rounded-2xl flex items-center justify-center text-2xl mb-6 group-hover:scale-110 transition-transform">
            🔮
          </div>
          <h3 class="text-xl font-bold text-white mb-2">Tecnología de Punta</h3>
          <p class="text-slate-400 text-sm leading-relaxed">
            ¿Cansado de sistemas legados? Usamos las versiones más recientes de Vue 3, Node.js, arquitecturas serverless e inteligencia artificial integrada.
          </p>
        </div>

        <!-- Carta 3 -->
        <div class="group bg-slate-900/50 border border-slate-800/80 hover:border-indigo-500/50 p-8 rounded-3xl transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-indigo-500/5">
          <div class="w-12 h-12 bg-indigo-500/10 rounded-2xl flex items-center justify-center text-2xl mb-6 group-hover:scale-110 transition-transform">
            👑
          </div>
          <h3 class="text-xl font-bold text-white mb-2">Compensación Élite</h3>
          <p class="text-slate-400 text-sm leading-relaxed">
            Creemos que el mejor talento merece la mejor recompensa. Ofrecemos salarios competitivos a nivel internacional y planes de stock options.
          </p>
        </div>
      </div>
    </section>
  </div>
</template>