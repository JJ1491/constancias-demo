# SistemaConstancias — Demostración pública para GitHub Pages

**Esta es una demostración con datos ficticios, NO el sistema institucional ni una validación oficial.**

## ¿Qué hace?
- `index.html`: portal público con búsqueda por folio y QR de ejemplo.
- `verificar.html?folio=DEMO-2026-0001`: recupera nombre/código/fecha/estado del catálogo.
- `gestor.html`: agrega registros ficticios, importa CSV, genera constancias/QR y exporta un nuevo catálogo.
- `catalogo-publico.js`: base pública estática, accesible a TODOS los visitantes.

Las páginas se pueden abrir con doble clic para la demostración local. **Para que el QR funcione desde un celular, publica los archivos completos en GitHub Pages y escanea el QR generado en la URL HTTPS del sitio**.

## Publicación (GitHub Pages)
1. En GitHub crea un repositorio **nuevo y público**, por ejemplo `constancias-demo`. NO lo mezcles con el repositorio original ni subas archivos `.env`, Excel reales, respaldos, claves o datos personales.
2. Extrae este ZIP y sube **todos los archivos y carpetas de su interior** a la raíz del repositorio. `index.html` debe quedar en la raíz, no dentro de una subcarpeta adicional.
3. Abre `Settings > Pages > Build and deployment > Deploy from a branch`.
4. Elige la rama `main` (o la que realmente uses) y `/(root)`; guarda.
5. GitHub mostrará la dirección del sitio, normalmente `https://TU_USUARIO.github.io/constancias-demo/`. Puede demorar unos minutos en actualizar.
6. Abre esa URL en tu computadora. Verás el QR de ejemplo. Escanéalo con un celular conectado a Internet: abrirá `verificar.html?folio=DEMO-2026-0001` y mostrará los datos ficticios publicados.

## Agregar folios nuevos sin servidor
1. Abre `gestor.html` en tu PC (también está publicado, pero NO tiene inicio de sesión ni autorización: todos los cambios son locales a cada navegador).
2. En `Importar / Respaldar`, escribe la **URL pública exacta de GitHub Pages** (con `/` final) y guarda.
3. Agrega un registro ficticio o importa CSV de prueba; genera su constancia.
4. Activa la confirmación de **solo datos ficticios** y pulsa `Descargar catalogo-publico.js actualizado`.
5. En GitHub, reemplaza el archivo `catalogo-publico.js` del repositorio por el descargado y confirma el commit.
6. Al publicarse el cambio, el QR de ese folio ya abrirá su registro desde cualquier teléfono con acceso a Internet. También puedes marcar una constancia como REVOCADA en el gestor y volver a publicar el catálogo.

**Los datos del gestor se quedan en `localStorage`, por navegador/dispositivo.** No hay sincronización automática. El archivo público solo se actualiza cuando tú lo sustituyes en GitHub. Para actualizar desde varios equipos o emitir documentos reales, hace falta una base de datos central, autenticación y API con controles de acceso; GitHub Pages NO ofrece ese backend.

## Qué información publica
Cada registro de `catalogo-publico.js` tiene únicamente `folio`, `nombre`, `codigo`, `fecha`, `estado`. **No incluye CURP ni claves**. Aunque no haya búsqueda por CURP, el nombre/código siguen siendo datos personales si son reales: usa exclusivamente datos inventados y consentimiento/evaluación legal antes de cualquier publicación con información real.

## Restricciones importantes
- No uses esta demo para identificar personas, emitir constancias oficiales, registrar CURP reales ni verificar identidad institucional.
- GitHub Pages es público. Cualquiera puede descargar `catalogo-publico.js` sin escanear ningún QR. Quitar un registro de la página no garantiza su desaparición del historial de Git o cachés.
- Las URLs de QR son enlaces a la página; **no llevan una firma digital ni prueban autenticidad criptográfica**. Un usuario con permisos de edición del repositorio podría cambiar los datos. No sustituye la auditoría, N3/N4/H3 ni el sistema original.
- Nunca publiques el proyecto original ni el candidato Windows 4W en un repositorio público por accidente.
- Si cambias el nombre del repositorio o tu dominio, los QR que ya imprimiste pueden dejar de apuntar al sitio correcto.
- Para un uso productivo con datos reales: servidor/API con base de datos y validación criptográfica de documentos, almacenamiento privado y políticas de seguridad.

## Prueba local
Abre `index.html` y pulsa "Abrir ejemplo". Si usas `file://`, la URL del QR contendrá una ruta local que **un teléfono externo no puede abrir**: la prueba con celular se realiza después de publicar en GitHub Pages.

## Licencia del generador QR
Consulta `LICENCIAS.txt`, que conserva el aviso MIT del componente QR adaptado.
