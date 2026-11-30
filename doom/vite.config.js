import { defineConfig } from 'vite';

// Rutas relativas: el juego se sirve desde doom/dist/, no desde la raíz de la web
export default defineConfig({
    base: './',
});
