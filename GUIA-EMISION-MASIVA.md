# SistemaConstancias — Emisión masiva y PDF de varias páginas

## Alcance
Se admite selección por filtro, selección total, emisión por lote, impresión de las constancias seleccionadas o todas las vigentes, y exportación del catálogo público. Cada constancia corresponde a una hoja A4. La estructura del documento sigue el patrón visual general de la referencia aportada (encabezado, folio, A quien corresponda, título, cuerpo, responsable, QR, pie); **no se reproducen los logos ni la firma oficial ni se afirman antecedentes penales**.

## Uso
1. Abrir `gestor.html` en el mismo navegador donde están almacenados los registros actuales. NO borrar datos del sitio ni cambiar de navegador.
2. Ir a `Constancias` → `Emisión masiva`, seleccionar los empleados (o seleccionar todos) y pulsar `Generar constancias seleccionadas`. Omite registros con constancia vigente, evita folios duplicados.
3. Usar `Imprimir último lote / Guardar PDF` o `Imprimir todas las vigentes`. Elegir destino `Guardar como PDF` en Chrome/Edge. Revisar tamaño A4, escala 100%, sin encabezados/pies de navegador, y conservar el archivo local. Se admite como máximo un lote de 500 hojas por operación de impresión.
4. Abrir `Importar / Respaldar` y exportar `catalogo-publico.js`, confirmar antes que solo contiene datos autorizados para difusión y **sin datos personales reales**. Sustituir el catálogo en GitHub Pages y esperar el despliegue. Los QR no encuentran los folios nuevos hasta que se actualice ese catálogo.
5. Exportar también copia JSON local para no perder registros y folios.

## Seguridad y límites
**No equivale a un sistema de emisión institucional.** Usa almacenamiento local modificable, sin autenticación real, autorización de folios, firma electrónica confiable ni auditoría inalterable. GitHub Pages es público. **No cargar ni publicar CURP o datos personales reales**. No puede emitir constancias oficiales de antecedentes penales ni realizar consultas de antecedentes. Los QR apuntan a un catálogo editable, no a una verificación auténtica. Folios `SC-AÑO-NÚMERO` son internos. Para un sistema real se necesita backend y controles N3/N4/H3, protección de datos, firmas verificables y autoridad acreditada.

Esta actualización no modifica la aplicación original React/Express/PostgreSQL ni el repositorio privado del proyecto.
