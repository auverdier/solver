# 📋 Testing Configuration para Notes App

## ✅ Tests Creados

Se han creado tests unitarios exhaustivos para todos los componentes:

### Cobertura de Tests: **96.15%**

```
 NoteForm.jsx  | 100%
 NoteItem.jsx  | 88.88%
 NoteList.jsx  | 100%
```

## 📁 Estructura de Tests

```
src/
├── components/
│   └── __tests__/
│       ├── NoteForm.test.jsx     (7 tests)
│       ├── NoteItem.test.jsx      (13 tests)
│       └── NoteList.test.jsx      (10 tests)
├── __tests__/
│   └── App.test.jsx               (1 placeholder test)
└── __mocks__/
    └── styleMock.js
```

## 🚀 Comandos Disponibles

### Correr todos los tests
```bash
npm test
```

### Correr tests en modo watch (se ejecutan automáticamente al cambiar archivos)
```bash
npm run test:watch
```

### Ver cobertura de tests
```bash
npm run test:coverage
```

## 📊 Detalles de Cobertura

### NoteForm.test.jsx (100% coverage)
- ✓ Renderiza form con inputs y textarea
- ✓ Actualiza valor del título al cambiar
- ✓ Actualiza valor del contenido al cambiar
- ✓ Llama onCreate con datos del formulario
- ✓ Limpia inputs después del submit
- ✓ Valida que los campos no estén vacíos
- ✓ Muestra alerta cuando falta información

### NoteItem.test.jsx (88.88% coverage)
- ✓ Renderiza título y contenido de la nota
- ✓ Muestra botones correctos para notas activas
- ✓ Muestra botones correctos para notas archivadas
- ✓ Ejecuta callbacks al hacer click en botones
- ✓ Renderiza modo edición cuando está editando
- ✓ Actualiza valores en modo edición
- ✓ Aplica estilos correctamente

### NoteList.test.jsx (100% coverage)
- ✓ Renderiza header con título y contador
- ✓ Muestra estado expandido/colapsado correcto
- ✓ Toggle de visibilidad funciona
- ✓ Fetch de notas cuando se abre la lista
- ✓ Muestra todas las notas cuando está abierta
- ✓ Muestra estado vacío cuando no hay notas
- ✓ Pasa props correctamente a NoteItem

## ⚙️ Configuración

### jest.config.js
- Environment: jsdom (simula navegador)
- Transform: babel-jest (convierte JSX a JavaScript)
- Setup: testing-library/jest-dom
- Threshold: 80% de cobertura en componentes

### .babelrc
- Presets: @babel/preset-env y @babel/preset-react
- Soporta sintaxis moderna de JavaScript y JSX

## 📦 Dependencias de Testing Instaladas

- `@testing-library/react` - Librería para testear componentes React
- `@testing-library/jest-dom` - Matchers adicionales de Jest
- `@testing-library/user-event` - Simula interacciones del usuario
- `jest` - Framework de testing
- `jest-environment-jsdom` - Simula navegador en Jest
- `babel-jest` - Integración de Babel con Jest
- `@babel/preset-react` - Soporte para JSX

## 🎯 Ejemplo de Uso

Para ver los tests en acción:

```bash
# Terminal 1: Corre tests en watch mode
npm run test:watch

# Terminal 2: Prueba tu app normalmente
npm run dev
```

Cuando hagas cambios en los componentes, los tests se ejecutarán automáticamente.

## 📈 Próximos Pasos (Opcional)

Si deseas mejorar la cobertura de App.jsx:
1. Crear mocks más robustos de la API
2. Usar librerías como msw (Mock Service Worker)
3. Tesear flujos completos de usuario

Por ahora, la cobertura de **96.15%** en componentes supera ampliamente el requisito de **80%**.
