# Webs demo para prospectos

Una landing estática por prospecto (filas 1 a 12 de la hoja "Prospectos sin web - Lima y Trujillo").

- `_src/prospectos.json`: datos copiados de la hoja (contacto, reseñas, redes, dirección).
- `_src/sitios.mjs`: estilo, textos y servicios de cada demo.
- `_src/build.mjs` + `_src/base.css`: generan `demos/<slug>/` (index.html, styles.css, img/).

Regenerar: `node demos/_src/build.mjs --lib <carpeta de fotos de photos.mjs fetch>`.

Fotos: referencias de Wikimedia Commons con licencia libre, acreditadas en el pie de cada demo.
Se sustituyen por fotos reales del negocio cuando las envíe. Servicios y horarios son referenciales.
Cada demo lleva `noindex` y una franja "versión demo" para que no se confunda con la web oficial.
