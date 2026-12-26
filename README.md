# Portafolio — Roberto Munizaga

Portafolio personal profesional para **Diseñador UX/UI & Desarrollador Front-end**.
Diseño oscuro de alto contraste (*Dark Mode*), acento cian eléctrico (`#2EE6FF`), tipografía moderna y estructura modular.

---

## 🚀 Cómo visualizar el proyecto

Tienes **dos opciones** listas para usar:

### Opción 1: Vista previa inmediata (Sin instalar nada)
Haz doble clic sobre el archivo **`vista-previa.html`** para abrirlo en cualquier navegador web (Chrome, Edge, Firefox, Safari).
- Incluye el 100% del diseño, tipografías, iconos vectoriales, interacciones de cotización, envío de mensajes y estilos responsivos.

### Opción 2: Proyecto Next.js (Desarrollo y Producción)
El proyecto utiliza **Next.js 14**, **React 18**, **Tailwind CSS**, **Framer Motion** y **Lucide React**.

Para iniciar el servidor de desarrollo:
```bash
npm run dev
```
Luego abre tu navegador en [http://localhost:3000](http://localhost:3000).

Para compilar la versión optimizada de producción:
```bash
npm run build
npm start
```

---

## 📁 Estructura del Proyecto

```text
portafolio/
├── app/
│   ├── _portafolio.jsx      ← Componente principal con todas las secciones y datos editables
│   ├── page.jsx             ← Ruta raíz / que renderiza _portafolio.jsx
│   ├── layout.jsx           ← Metadatos, fuentes Google Fonts (Plus Jakarta Sans) y viewport
│   └── globals.css          ← Directivas Tailwind y estilos globales
├── public/
│   └── images/              ← Imágenes de proyectos y capturas de pantalla
├── images/                  ← Copia local para compatibilidad directa con vista-previa.html
├── tailwind.config.js       ← Configuración de tokens de color (void, base, card, accent)
├── package.json             ← Dependencias y scripts del proyecto
├── vista-previa.html        ← Archivo HTML autónomo de vista previa instantánea
└── README.md                ← Documentación del proyecto
```

---

## 🎨 Secciones Incluidas

1. **Header & Navegación**:
   - Monograma geométrico moderno con la letra **R**.
   - Enlaces de salto suave: *Inicio*, *Acerca de*, *Servicios*, *Proyectos*.
   - Botón de llamado a la acción: **CONTACTO**.
   - Menú móvil desplegable responsivo.

2. **Acerca de Mí (Biografía Profesional)**:
   - Título principal y descripción de perfil.
   - **Metodologías & Herramientas**: Tarjetas en cuadrícula para *Diseño*, *Desarrollo* y *Metodologías*.
   - **Contribuciones**: Trayectoria como instructor y asesor formativo.

3. **Servicios**:
   - *Diseño UX/UI*: Investigación, wireframes, interfaces y design systems.
   - *Consultoría*: Asesoría técnica, mentorías y formación.
   - *Branding Digital*: Identidad visual, guías de estilo y estrategia de marca.
   - Botón interactivo **COTIZAR →** que desplaza al formulario y precarga el servicio seleccionado.

4. **Proyectos Destacados**:
   - 3 tarjetas con imágenes de alta calidad, etiquetas tecnológicas (`UX/UI`, `RESPONSIVE`, `FIGMA`) y enlaces de acción (*Descargar proyecto*, *Ver proyecto en vivo*).

5. **Trabajemos Juntos (Contacto)**:
   - Formulario interactivo con validación y notificación flotante (Toast).
   - Datos directos de contacto (Email, Teléfono, Ubicación).
   - Enlaces a redes sociales (*LinkedIn*, *GitHub*, *Web*).
   - Tarjeta promocional destacada para descargar el **Currículum Vitae**.
