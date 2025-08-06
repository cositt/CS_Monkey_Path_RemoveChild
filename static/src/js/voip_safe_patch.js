/**
 * Monkey Patch para Node.prototype.removeChild
 * 
 * Este parche previene errores cuando se intenta eliminar nodos
 * que ya no existen en el DOM, especialmente útil en el widget VoIP.
 * 
 * Compatible con Odoo 15 y 16.
 */

(function() {
    'use strict';
    
    // Guardar la función original
    const originalRemoveChild = Node.prototype.removeChild;
    
    // Aplicar el monkey patch
    Node.prototype.removeChild = function(child) {
        try {
            // Verificar si el nodo hijo existe en este nodo padre
            if (this.contains && this.contains(child)) {
                return originalRemoveChild.call(this, child);
            } else {
                // El nodo no existe, no lanzar error
                console.warn('SafeRemoveChild: error capturado y evitado - nodo no encontrado en el DOM');
                return child; // Retornar el nodo como si se hubiera eliminado correctamente
            }
        } catch (error) {
            // Capturar cualquier otro error inesperado
            console.warn('SafeRemoveChild: error capturado y evitado -', error.message);
            return child;
        }
    };
    
    // Log de confirmación
    console.log('SafeRemoveChild: Monkey patch aplicado correctamente');
    
})(); 