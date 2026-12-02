# Instrucciones permanentes para Codex — Portafolio IUV

## 1. Contexto del proyecto
- Proyecto académico: portafolio web de la asignatura **Inserción a la Vida Universitaria** de Tecnología en Desarrollo de Software, Universidad del Valle, sede Yumbo.
- Integrantes: **Jhon Anderson Vargas y Juan Pablo Tavera**.
- Repositorio GitHub: `https://github.com/ju4n43/portafolio-IUV`.
- Publicación: `https://ju4n43.github.io/portafolio-IUV/`.
- Proyecto estático de GitHub Pages. La estructura original usa tres archivos en la raíz: `index.html`, `style.css` y `script.js`.
- Lee también `CONTENIDO_PORTAFOLIO.md` antes de trabajar con los textos del sitio.

## 2. Regla principal
**Amplía el proyecto existente; no lo reconstruyas desde cero.** Conserva su identidad visual y las funciones que ya operan. Haz cambios pequeños, claros y necesarios.

## 3. Tecnología y restricciones
- Mantén HTML, CSS y JavaScript nativos.
- No introduzcas React, Vue, Angular, Tailwind, Bootstrap, npm, bundlers ni dependencias nuevas sin autorización expresa.
- No conviertas el sitio en una aplicación con backend. Debe seguir siendo publicable como sitio estático en GitHub Pages.
- Respeta las rutas relativas para que funcione bajo la ruta del proyecto `/portafolio-IUV/`.

## 4. Identidad visual que debe conservarse
Los archivos actuales definen una identidad oscura, tecnológica y minimalista:
- Fondo: `#0a0c12`.
- Texto principal: `#eceef5`.
- Texto secundario: `#a1a8ba`.
- Acento azul: `#8ab4ff`.
- Acento violeta: `#b794f6`.
- Tipografías: Inter y Space Grotesk.
- Tarjetas translúcidas con bordes suaves, esquinas redondeadas y brillo radial al pasar el cursor.
- Barra de navegación fija y translúcida.
- Orbes desenfocados, degradados y animaciones discretas.
- Aparición progresiva de tarjetas y elementos al desplazarse.

No reemplaces esta estética por una plantilla genérica ni por los colores de la Universidad del Valle. El contenido es institucional, pero la identidad visual original del proyecto es azul/violeta sobre fondo oscuro.

## 5. Funcionalidades actuales que se deben preservar o mejorar sin eliminarlas
Inspecciona el código existente antes de editar. Actualmente incluye:
- Texto animado tipo máquina de escribir en el encabezado.
- Barra de progreso de desplazamiento.
- Navegación con indicador de sección activa.
- Animaciones de aparición (`.reveal` y `.tarjeta`).
- Tarjetas con efecto de brillo que sigue el cursor.
- Diálogo/modal para mostrar detalles de las tarjetas.
- Contador animado (`data-meta`).
- Botón de consejo aleatorio.

Si cambias los identificadores o la estructura de las secciones, actualiza de forma coherente los selectores y observadores de `script.js`. No dejes enlaces de navegación rotos ni selectores que apunten a elementos inexistentes.

## 6. Contenido y autores
- El portafolio debe presentar **cinco módulos** en el orden del documento `CONTENIDO_PORTAFOLIO.md`.
- Mantén el contenido breve, claro y útil. No copies las diapositivas completas ni conviertas cada módulo en un capítulo extenso.
- Cada módulo debe contener, de forma compacta: una descripción, aprendizajes clave, una síntesis de lo aprendido, una reflexión de cada integrante y evidencia/referencias cuando existan.
- Cuando se mencione a los autores o integrantes, escribe siempre **Jhon Anderson Vargas y Juan Pablo Tavera**. No presentes a Juan Pablo como único autor.
- No publiques las edades de los integrantes; se proporcionaron solo como contexto de redacción y no son necesarias para el portafolio.
- Las reflexiones del documento son borradores redactados a partir del material de clase. No añadas anécdotas, vivencias, opiniones específicas ni resultados personales no confirmados.
- No inventes actividades, resultados, imágenes, documentos, citas ni datos estadísticos.
- Las analogías de cerebro/sistema operativo, CPU/RAM, Runtime, bugs y `try-catch` son recursos pedagógicos de las diapositivas; preséntalas como analogías, no como equivalencias científicas literales.
- Si una cifra de una diapositiva no tiene referencia verificable, no la conviertas en una afirmación factual del sitio.
- Conserva las referencias y enlaces de fuente especificados en `CONTENIDO_PORTAFOLIO.md`. Abre los enlaces externos en una pestaña nueva solo si añades `target="_blank"` junto con `rel="noopener noreferrer"`.

## 7. Dirección de diseño/contenido
- La portada debe identificar claramente la asignatura y a los dos integrantes.
- La sección de módulos debe mostrar exactamente cinco tarjetas, con título y descripción breve.
- Al abrir un módulo, presenta información organizada y escaneable. Reutiliza el patrón de tarjeta/modal del proyecto si resulta adecuado, pero amplía el contenido del diálogo de manera semántica; no metas un texto largo entero dentro de un único atributo `data-detalle`.
- Usa títulos, párrafos cortos, listas pequeñas, enlaces de evidencia y referencias discretas.
- Incluye un apartado breve de presentación del equipo solo con información confirmada. No inventes biografías.
- Si no existe un correo de contacto confirmado, no inventes uno ni mantengas texto de relleno como “correo electrónico”; sustituye ese espacio por una sección útil como “Fuentes y recursos” o “Sobre el proyecto”.
- Para videos suministrados por el usuario, utiliza los enlaces de YouTube del documento maestro. Si se incrustan, deben ser responsivos y no iniciar reproducción automática.
- No uses imágenes de stock ni imágenes generadas como si fueran evidencias reales del curso. Prioriza capturas originales que el usuario incorpore al repositorio o utiliza enlaces a los recursos originales.

## 8. Accesibilidad, rendimiento y responsive
- Debe funcionar en computador, tableta y celular.
- Evita desbordamiento horizontal y comprueba especialmente anchuras móviles pequeñas.
- Usa elementos semánticos, jerarquía correcta de encabezados, textos alternativos y controles accesibles con teclado.
- Los botones/tarjetas interactivas deben poder operarse con teclado y mostrar foco visible.
- El diálogo debe poder cerrarse con teclado (Escape), con su botón de cierre y sin cerrar accidentalmente al interactuar con su contenido.
- Respeta `prefers-reduced-motion` para reducir animaciones cuando el sistema lo solicita.
- Evita cargar imágenes innecesarias o demasiado pesadas.

## 9. Seguridad y calidad del código
- No uses `innerHTML` con contenido no confiable. Prefiere `textContent` o creación explícita de nodos DOM.
- Evita errores de consola y listeners duplicados.
- Comprueba que las referencias a elementos DOM existan antes de utilizarlas cuando sea necesario.
- Corrige errores tipográficos reales si están en el área que modificas, sin hacer refactorizaciones ajenas a la tarea.
- Mantén el código legible y comentado solo cuando aporte claridad.

## 10. Flujo de trabajo obligatorio
1. **Antes de editar:** inspecciona `git status`, la rama activa y todos los archivos relevantes. No sobrescribas cambios del usuario.
2. Lee `CONTENIDO_PORTAFOLIO.md` y compara su contenido con el HTML/CSS/JS actuales.
3. En la primera revisión, no edites. Informa qué existe, qué falta, qué archivos cambiarías y cómo preservarás las funciones.
4. Espera autorización antes de modificar los archivos originales.
5. Cuando se autorice, realiza una implementación por etapas y explica los cambios.
6. Ejecuta las verificaciones posibles: revisar estructura HTML, comprobar enlaces/IDs/selectores, validar sintaxis de JavaScript y probar la página localmente si el entorno lo permite.
7. Inspecciona el diff completo y resume qué cambió, qué pruebas se ejecutaron y qué queda pendiente.
8. No hagas `git push`, no publiques en GitHub Pages y no fusiones a `main` sin autorización explícita del usuario.

## 11. Protección del repositorio
- Antes de cualquier modificación, confirma que existe una copia de seguridad o un punto de restauración Git.
- Si Codex ofrece un entorno **Worktree**, úsalo para mantener aislado el trabajo respecto al checkout principal. Si no está disponible, crea una rama de trabajo y conserva la rama `main` intacta.
- No uses comandos destructivos (`reset --hard`, `clean -fd`, borrados masivos o sobrescrituras) para resolver conflictos sin autorización explícita.
- Nunca elimines archivos ni recursos cuyo propósito no hayas identificado.
