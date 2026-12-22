# WC Legal

Editor de documentos para abogados en Costa Rica: la base de Word, con herramientas legales. Funciona sin internet.

- `legal/src/`: código del editor. `legal/build.js` lo une en `assets/legal.html`, que es lo que carga la app.
- `App.tsx`: app nativa (abrir, guardar, compartir, PDF).
- `legal/src/diccionario.txt`: diccionario de seis lenguas indígenas, tomado de Matriz Contable. Falta documentar su fuente y los permisos de uso.

```
npm run legal        # genera assets/legal.html (correrlo después de cambiar legal/src)
npm run test:legal   # pruebas en navegador (requiere playwright)
```

Los machotes de `legal/src/plantillas.js` son puntos de partida: un abogado debe revisarlos antes de usarlos.
