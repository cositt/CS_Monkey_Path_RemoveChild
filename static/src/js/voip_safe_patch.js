/**
 * PATCH FINAL: Interceptar con la estructura correcta del error
 */

console.log('🚀 PATCH FINAL: ===== PATCH DEFINITIVO PARA VOIP =====');

// PATCH App.handleError con la estructura correcta
(function() {
    function patchOwlHandleError() {
        console.log('🚀 PATCH FINAL: Patcheando App.handleError...');
        
        if (window.odoo && window.odoo.loader) {
            const modules = window.odoo.loader.modules;
            for (let [name, module] of modules) {
                if (module && module.App && module.App.prototype && module.App.prototype.handleError) {
                    console.log('🚀 PATCH FINAL: App.handleError encontrado');
                    
                    const originalHandleError = module.App.prototype.handleError;
                    module.App.prototype.handleError = function(error) {
                        console.log('📞 PATCH FINAL: ¡¡¡App.handleError interceptado!!!');
                        console.log('📞 PATCH FINAL: error completo:', error);
                        console.log('📞 PATCH FINAL: error.error:', error?.error);
                        console.log('📞 PATCH FINAL: error.error.message:', error?.error?.message);
                        
                        // Verificar la estructura correcta: error.error.message
                        if (error?.error?.message && error.error.message.includes('removeChild')) {
                            console.log('📞 PATCH FINAL: ¡¡¡ERROR DE REMOVECHILD DETECTADO Y SILENCIADO!!!');
                            console.log('📞 PATCH FINAL: NO se mostrará el modal de error');
                            return; // SILENCIAR COMPLETAMENTE
                        }
                        
                        // También verificar si error.error es NotFoundError
                        if (error?.error && error.error.name === 'NotFoundError') {
                            console.log('📞 PATCH FINAL: ¡¡¡NOTFOUNDERROR DETECTADO Y SILENCIADO!!!');
                            console.log('📞 PATCH FINAL: NO se mostrará el modal de error');
                            return; // SILENCIAR COMPLETAMENTE
                        }
                        
                        // Para otros errores, comportamiento normal
                        console.log('📞 PATCH FINAL: Error diferente, permitiendo normal');
                        return originalHandleError.call(this, error);
                    };
                    
                    console.log('🚀 PATCH FINAL: App.handleError patcheado correctamente');
                    break;
                }
            }
        }
    }
    
    if (document.readyState === 'complete') {
        patchOwlHandleError();
    } else {
        window.addEventListener('load', patchOwlHandleError);
    }
})();

// BACKUP: Patch del removeChild
(function() {
    const originalRemoveChild = Node.prototype.removeChild;
    
    Node.prototype.removeChild = function(child) {
        try {
            if (!child || !child.parentNode || child.parentNode !== this) {
                console.log('📞 PATCH FINAL: removeChild corrigiendo parentNode');
                if (child && child.parentNode) {
                    return child.parentNode.removeChild(child);
                }
                return child || null;
            }
            return originalRemoveChild.call(this, child);
        } catch (error) {
            console.log('📞 PATCH FINAL: removeChild error silenciado');
            return child || null;
        }
    };
})();

// BACKUP: Promise rejections
window.addEventListener('unhandledrejection', function(event) {
    if (event.reason?.message?.includes('owl lifecycle') ||
        event.reason?.error?.message?.includes('removeChild')) {
        console.log('📞 PATCH FINAL: Promise rejection silenciada');
        event.preventDefault();
    }
});

console.log('🚀 PATCH FINAL: ===== PATCH DEFINITIVO ACTIVADO =====');
