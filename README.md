# Monkey Patch RemoveChild

## Descripción

Módulo de Odoo que aplica un monkey patch al método `Node.prototype.removeChild` para prevenir errores en el widget VoIP.

## Problema Solucionado

Error recurrente en Odoo:
```
UncaughtPromiseError > OwlError
Caused by: NotFoundError: Failed to execute 'removeChild' on 'Node': The node to be removed is not a child of this node.
```

## Solución

El módulo aplica un parche que:
1. Verifica si el nodo hijo existe antes de intentar eliminarlo
2. Si no existe, evita el error y retorna el nodo
3. Registra una advertencia en la consola para debugging

## Instalación

1. Copiar el módulo a la carpeta `addons` de Odoo
2. Actualizar la lista de aplicaciones
3. Instalar el módulo "Monkey Patch RemoveChild"

## Compatibilidad

- Odoo 15
- Odoo 16

## Archivos del Módulo

- `__manifest__.py` - Configuración del módulo
- `__init__.py` - Inicialización del módulo
- `static/src/js/voip_safe_patch.js` - Código JavaScript del parche

## Autor

CS 