# Estructura del proyecto — Middle (archivos)

```
solucion-middle-archivos/
├── index.html
├── css/style.css
├── js/
│   ├── utils/{format,validation}.js
│   ├── formato/
│   │   ├── json.format.js      # adaptador JSON
│   │   ├── xml.format.js       # adaptador XML (DOMParser)
│   │   └── index.js            # selección por nombre/contenido
│   ├── ui.js
│   ├── services/
│   │   ├── state.service.js    # estado en memoria
│   │   ├── archivo.service.js  # fetch / Blob / FileReader
│   │   ├── auth.service.js
│   │   ├── wallet.service.js
│   │   └── contacts.service.js
│   ├── pages/{login,menu,deposit,sendmoney,transactions}.page.js
│   └── app.js
├── tests/{assert.js, *.test.js, test.html}
├── data/{usuarios.json, usuarios.xml}
├── README.md · INSTRUCCIONES.md · SOLUCION_PASO_A_PASO.md
├── ESTRUCTURA_DEL_PROYECTO.md · ARCHIVOS_EXPLICADOS.md
```
