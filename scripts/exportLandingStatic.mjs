import { mkdirSync, writeFileSync } from 'fs';
mkdirSync('static-export', { recursive: true });
writeFileSync('static-export/index.html', `<!doctype html><html lang="fr"><head><meta charset="utf-8"/><meta name="viewport" content="width=device-width,initial-scale=1"/><title>FireCal</title></head><body style="font-family:Inter,system-ui;background:#090909;color:#fff"><main><h1>FireCal</h1><p>Landing statique SEO exportée. Lancez l'app Next pour l'expérience complète.</p></main></body></html>`);
console.log('static-export/index.html generated');
