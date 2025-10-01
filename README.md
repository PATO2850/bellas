# Bellas Beauty - Aplicación Web de Cosmética Natural

Una aplicación web moderna y elegante para una marca de cosméticos y cuidado de la piel, diseñada con una estética inspirada en spas y naturaleza.

## 🌟 Características Principales

### 🎨 Diseño Elegante

- **Paleta de colores suaves**: Tonos pastel, beige, rosados y verdes claros
- **Tipografía minimalista**: Playfair Display para títulos y Inter para texto
- **Animaciones sutiles**: Efectos de flotación y transiciones suaves
- **Estilo inspirado en spas**: Elementos decorativos y colores relajantes

### 🛍️ Catálogo de Productos

- **Filtros inteligentes**:
  - Tipo de piel (seca, grasa, mixta, sensible)
  - Necesidad específica (hidratación, anti-edad, control de acné, manchas)
  - Ingredientes naturales (vitamina C, ácido hialurónico, retinol, niacinamida)
- **Productos con información detallada**
- **Sistema de wishlist**

### 🤖 Probador Virtual con IA

- **Simulación de IA** para probar productos virtualmente
- **Interfaz intuitiva** para seleccionar productos
- **Efectos visuales** que muestran cómo se verían los productos en el rostro
- **Procesamiento simulado** con feedback visual

### 📝 Blog de Belleza

- **Consejos de skincare** y tendencias de belleza
- **Artículos destacados** con diseño atractivo
- **Categorías organizadas** (Skincare, Ingredientes, Tendencias)
- **Meta información** (fecha, tiempo de lectura)

### 🧴 Rutinas Personalizadas

- **Cuestionario interactivo** de 5 preguntas
- **Análisis de tipo de piel** y necesidades específicas
- **Rutinas personalizadas** (matutina y nocturna)
- **Recomendaciones de productos** basadas en respuestas
- **Agregar rutina al carrito** con un clic

### ⭐ Reseñas Visuales

- **Testimonios reales** de clientes
- **Fotos de perfil** y calificaciones con estrellas
- **Productos mencionados** en cada reseña
- **Diseño atractivo** con cards flotantes

### 🛒 Carrito de Compras

- **Funcionalidad completa** de agregar/eliminar productos
- **Cálculo automático** de totales
- **Interfaz modal** elegante
- **Contador de productos** en tiempo real

### 🎯 Misión y Visión

- **Sección dedicada** a los valores de la empresa
- **Diseño elegante** con iconos y tarjetas flotantes
- **Mensaje inspirador** sobre belleza natural y sostenibilidad

### 📞 Formulario de Contacto

- **Formulario completo** con validación en tiempo real
- **Información de contacto** con iconos y detalles
- **Validación de email** y campos requeridos
- **Estados de carga** y confirmación de envío

## 🚀 Tecnologías Utilizadas

- **HTML5**: Estructura semántica y accesible
- **CSS3**:
  - Grid y Flexbox para layouts responsivos
  - Variables CSS para consistencia de colores
  - Animaciones y transiciones suaves
  - Media queries para diseño responsivo
- **JavaScript ES6+**:
  - Funcionalidad interactiva
  - Filtros dinámicos
  - Gestión de estado del carrito
  - Simulación de IA para probador virtual
  - Cuestionario interactivo

## 🎨 Paleta de Colores

```css
--primary-pink: #F8E8E8
--secondary-pink: #F4D1D1
--accent-pink: #E8B4B4
--soft-beige: #F5F1EB
--warm-beige: #E8DCC6
--sage-green: #E8F4E8
--mint-green: #D1E8D1
--lavender: #F0E8F8
--cream: #FDFCF8
```

## 📱 Diseño Responsivo

La aplicación está completamente optimizada para:

- **Desktop** (1200px+)
- **Tablet** (768px - 1199px)
- **Mobile** (hasta 767px)

### Características Responsivas:

- Navegación adaptativa con menú hamburguesa
- Grids que se ajustan automáticamente
- Tipografía escalable
- Imágenes optimizadas
- Botones y elementos táctiles apropiados

## 🎯 Funcionalidades Interactivas

### 1. Filtros de Productos

```javascript
// Filtrado en tiempo real por múltiples criterios
filterProducts() {
    const skinType = document.getElementById('skinType').value;
    const skinNeed = document.getElementById('skinNeed').value;
    const ingredients = document.getElementById('ingredients').value;
    // ... lógica de filtrado
}
```

### 2. Probador Virtual

```javascript
// Simulación de IA para probar productos
simulateVirtualTryOn(productType) {
    // Procesamiento simulado con feedback visual
    // Aplicación de efectos visuales
}
```

### 3. Cuestionario de Rutina

```javascript
// Sistema de preguntas progresivas
const quizQuestions = [
  // 5 preguntas sobre tipo de piel y necesidades
];
```

### 4. Carrito de Compras

```javascript
// Gestión completa del carrito
addToCart(productId) {
    // Agregar productos con cantidad
    // Actualización de UI en tiempo real
}
```

### 5. Formulario de Contacto

```javascript
// Validación y envío de formulario
handleContactForm(e) {
    // Validación de campos
    // Simulación de envío
    // Feedback al usuario
}
```

### 6. Zoom de Imágenes

```javascript
// Efecto zoom en imágenes de productos
setupImageZoom() {
    // Hover effects con transform scale
    // Transiciones suaves
}
```

## 🎨 Elementos de Diseño

### Iconografía

- **Font Awesome** para iconos consistentes
- **Íconos delicados** que complementan la estética
- **Estados interactivos** con cambios de color

### Animaciones

- **Flotación suave** de elementos decorativos
- **Fade-in** para elementos al hacer scroll
- **Hover effects** sutiles en botones y cards
- **Transiciones** suaves entre estados

### Tipografía

- **Playfair Display**: Títulos elegantes y serif
- **Inter**: Texto legible y moderno
- **Jerarquía clara** con diferentes pesos y tamaños

## 🔧 Instalación y Uso

1. **Clonar o descargar** los archivos del proyecto
2. **Abrir `index.html`** en un navegador web moderno
3. **No se requiere servidor** - funciona directamente desde archivos locales

### Estructura de Archivos:

```
├── index.html          # Página principal
├── styles.css          # Estilos y diseño
├── script.js           # Funcionalidad JavaScript
└── README.md           # Documentación
```

## 🌐 Compatibilidad

- **Chrome** 80+
- **Firefox** 75+
- **Safari** 13+
- **Edge** 80+

## 📈 Optimizaciones

### Performance

- **Lazy loading** de imágenes
- **Intersection Observer** para animaciones
- **Event delegation** para mejor rendimiento
- **CSS optimizado** con variables y reutilización

### Accesibilidad

- **Navegación por teclado**
- **Contraste adecuado** de colores
- **Alt text** en imágenes
- **Estructura semántica** HTML

### SEO

- **Meta tags** apropiados
- **Estructura semántica**
- **Contenido optimizado**

## 🎯 Próximas Mejoras

- [ ] **Integración con API real** para productos
- [ ] **Sistema de autenticación** de usuarios
- [ ] **Procesamiento de pagos** real
- [ ] **IA real** para probador virtual
- [ ] **Sistema de reviews** dinámico
- [ ] **Notificaciones push**
- [ ] **Modo oscuro**
- [ ] **PWA** (Progressive Web App)

## 📞 Soporte

Para preguntas o sugerencias sobre la aplicación, por favor contacta al equipo de desarrollo.

---

**Bellas Beauty** - _Belleza natural, ingredientes puros_ ✨
