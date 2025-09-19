import { AngularNodeAppEngine } from '@angular/ssr/node';
import express from 'express';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const server = express();
const __dirname = dirname(fileURLToPath(import.meta.url));

// Obtener la ruta de los archivos estáticos
const browserDistFolder = join(__dirname, '../browser');

// Servir archivos estáticos
server.use(express.static(browserDistFolder));

// Manejar todas las rutas - FORMA MÁS SIMPLE
server.all('*', (req, res) => {
  const app = new AngularNodeAppEngine();
  app.handle(req, res).catch(err => {
    console.error('Error handling request:', err);
    res.status(500).send('Internal Server Error');
  });
});

const port = process.env['PORT'] || 4000;
server.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});