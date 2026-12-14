# Webs demo para prospectos

Una landing estática por prospecto (filas 1 a 12 de la hoja "Prospectos sin web - Lima y Trujillo").

- `_src/prospectos.json`: datos copiados de la hoja (contacto, reseñas, redes, dirección).
- `_src/sitios.mjs`: estilo, textos y servicios de cada demo.
- `_src/build.mjs` + `_src/base.css`: generan `demos/<slug>/` (index.html, styles.css, img/).

Regenerar: `node demos/_src/build.mjs --lib <carpeta de fotos de photos.mjs fetch>`.

Fotos: referencias de Wikimedia Commons con licencia libre, acreditadas en el pie de cada demo.
Se sustituyen por fotos reales del negocio cuando las envíe. Servicios y horarios son referenciales.
Cada demo lleva `noindex` y una franja "versión demo" para que no se confunda con la web oficial.

## Enlaces publicados (Vercel, equipo montoyambryan-9962)

| N° | Negocio | Demo |
|---|---|---|
| 1 | Veterhouse | https://veterhouse-demo.vercel.app |
| 2 | Perfect Smile | https://perfect-smile-demo.vercel.app |
| 3 | Wimavet | https://wimavet-demo.vercel.app |
| 4 | Mi Mascota | https://mi-mascota-demo.vercel.app |
| 5 | CliniPets | https://clinipets-demo.vercel.app |
| 6 | Animal Center | https://animal-center-demo.vercel.app |
| 7 | Óptica Visión Lab | https://vision-lab-demo.vercel.app |
| 8 | CliniCat | https://clinicat-demo.vercel.app |
| 9 | Cuna Jardín California | https://cuna-jardin-california-demo.vercel.app |
| 10 | Artrocentro | https://artrocentro-demo.vercel.app |
| 11 | Mr. Guau | https://mr-guau-demo.vercel.app |
| 12 | Veterinaria Canes | https://veterinaria-canes-demo.vercel.app |
