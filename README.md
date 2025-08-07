# CS Monkey Patch RemoveChild

🩹 **Solución definitiva para errores de VText$1.remove en Owl framework de Odoo**

## 📋 Descripción

Este módulo resuelve un bug crítico en Odoo 18.0 donde el framework Owl genera errores `NotFoundError: Failed to execute 'removeChild' on 'Node'` durante operaciones VoIP, específicamente al colgar llamadas.

### 🐛 Problema Original

```
OwlError: An error occured in the owl lifecycle
Caused by: NotFoundError: Failed to execute 'removeChild' on 'Node': 
The node to be removed is not a child of this node.
    at VText$1.remove (web.assets_web.min.js:823:28)
```

**Síntomas:**
- ❌ Modal de error "¡Uy! Ocurrió un error..." aparece al colgar llamadas VoIP
- ❌ Interfaz puede quedar inestable
- ❌ Experiencia de usuario deteriorada

## ✅ Solución Implementada

### 🎯 Estrategia Multinivel

1. **Interceptación en App.handleError**: Silencia errores de removeChild antes de que generen modales
2. **Patch preventivo en Node.prototype.removeChild**: Corrige parentNode incorrectos
3. **Promise rejection handling**: Manejo de errores asíncronos
4. **Logging detallado**: Para debugging y monitoreo

### 🔧 Funcionamiento Técnico

El módulo intercepta el `App.handleError` de Owl y detecta errores relacionados con `removeChild`:

```javascript
// Detecta estructura: {fiber: RootFiber, error: NotFoundError}
if (error?.error?.message && error.error.message.includes('removeChild')) {
    // SILENCIA EL ERROR - No muestra modal
    return;
}
```

## 📦 Instalación

### Prerrequisitos
- Odoo 18.0
- Módulo `web` instalado

### Pasos de Instalación

1. **Colocar el módulo** en el directorio de addons extra:
```bash
git clone https://github.com/cositt/CS_Monkey_Path_RemoveChild.git cs_monkey_patch_removechild
```

2. **Actualizar lista de aplicaciones** en Odoo

3. **Instalar el módulo**:
```bash
./odoo-bin -d tu_database -i cs_monkey_patch_removechild
```

4. **Reiniciar el servidor** para aplicar los patches JavaScript

## 🚀 Uso

El módulo funciona **automáticamente** una vez instalado. No requiere configuración adicional.

### Verificación de Funcionamiento

1. Abrir consola del navegador (F12)
2. Buscar logs con prefijo `🚀 PATCH FINAL:`
3. Realizar llamada VoIP y colgar
4. Verificar que no aparece modal de error

**Logs esperados:**
```
🚀 PATCH FINAL: ===== PATCH DEFINITIVO PARA VOIP =====
🚀 PATCH FINAL: App.handleError encontrado
📞 PATCH FINAL: ¡¡¡NOTFOUNDERROR DETECTADO Y SILENCIADO!!!
```

## 🔍 Troubleshooting

### El patch no se carga
- Verificar que el módulo está instalado: `Settings > Apps > cs_monkey_patch_removechild`
- Limpiar cache de assets y reiniciar servidor
- Verificar logs en consola del navegador

### El error sigue apareciendo
- Verificar que aparecen los logs `🚀 PATCH FINAL` en consola
- Comprobar que la versión de Odoo es compatible (18.0)
- Revisar si hay otros módulos conflictivos

## 🛠️ Desarrollo

### Estructura del Proyecto
```
cs_monkey_patch_removechild/
├── __init__.py
├── __manifest__.py
├── static/
│   └── src/
│       └── js/
│           └── voip_safe_patch.js
├── README.md
└── ESTADO_DEL_TRABAJO.md
```

### Archivos Clave

- **`voip_safe_patch.js`**: Lógica principal del patch
- **`__manifest__.py`**: Configuración del módulo y assets
- **`ESTADO_DEL_TRABAJO.md`**: Historial detallado del desarrollo

## 📄 Licencia

Este módulo está desarrollado por **Cositt Technology** para uso interno y clientes.

## 🤝 Contribuciones

Para reportar bugs o sugerir mejoras, contactar con el equipo de desarrollo.

## 📝 Changelog

### v1.0 - 2025-08-07
- ✅ Solución inicial implementada
- ✅ Interceptación de App.handleError
- ✅ Patch preventivo de removeChild
- ✅ Sistema de logging para debugging
- ✅ Manejo de promise rejections

## ⚠️ Notas Importantes

- **Solo para Odoo 18.0**: El módulo está específicamente diseñado para esta versión
- **Impacto mínimo**: No afecta funcionalidad normal, solo silencia errores específicos
- **Reversible**: Se puede desinstalar sin efectos secundarios

---

**Desarrollado por Cositt Technology** 🚀  
*Transformando problemas complejos en soluciones elegantes*
