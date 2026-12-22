# WC Legal

Editor de documentos para abogados en Costa Rica: la base de Word, con herramientas legales. Funciona sin internet.

- `legal/src/`: código del editor. `legal/build.js` lo une en `assets/legal.html`, que es lo que carga la app.
- `legal/src/despacho.js`: casos, agenda de plazos, machotes propios y respaldo. Se inserta dentro de `app.js`.
- `App.tsx`: app nativa (abrir, guardar, compartir, PDF).
- `legal/src/diccionario.txt`: diccionario de seis lenguas indígenas, tomado de Matriz Contable. Es gratuito: no debe quedar detrás de un pago. Fuentes conocidas: Boruca: Espíritu Santo Maroto Rojas, Lengua o dialecto boruca o brúnkajk (ed. Quesada). Bribri: diccionario de Margery, en parte. Maleku: Enciclopedia maléku de los animales, DIPALICORI-UCR. Térraba: Diccionario pictográfico del cuerpo humano y Enciclopedia de agricultura Brörán, DIPALICORI-UCR, en parte. Las fuentes de las demás entradas, incluidas las de cabécar y ngäbere, están por documentar. Falta confirmar los permisos de uso.

```
npm run legal        # genera assets/legal.html (correrlo después de cambiar legal/src)
npm run test:legal   # pruebas en navegador (requiere playwright)
```

Los machotes de `legal/src/plantillas.js` son puntos de partida: un abogado debe revisarlos antes de usarlos.
