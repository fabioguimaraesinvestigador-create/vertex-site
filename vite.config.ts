import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";
import { readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";

// Site multipágina: cada index.html gerado por scripts/gerar-paginas.mjs
// (mais o 404.html) vira uma página estática no build.
const raiz = __dirname;
const ignorar = new Set(["node_modules", "dist", ".git", "public", "src", "scripts"]);

function paginasHtml(pasta: string, achadas: Record<string, string> = {}) {
  for (const nome of readdirSync(pasta)) {
    if (ignorar.has(nome)) continue;
    const caminho = join(pasta, nome);
    if (statSync(caminho).isDirectory()) paginasHtml(caminho, achadas);
    else if (nome === "index.html" || (pasta === raiz && nome === "404.html")) {
      achadas[relative(raiz, caminho).replace(/\\/g, "/")] = caminho;
    }
  }
  return achadas;
}

export default defineConfig({
  plugins: [tailwindcss()],
  build: {
    rollupOptions: { input: paginasHtml(raiz) },
  },
});
