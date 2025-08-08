{
    'name': 'CS Monkey Patch RemoveChild',
    'version': '1.0.0',
    'summary': 'Patch preventivo para errores VText$1.remove de Owl en VoIP',
    'description': """
CS Monkey Patch RemoveChild
===========================

Solucion definitiva para errores de VText$1.remove en Owl framework de Odoo.

Este modulo resuelve un bug critico en Odoo 18.0 donde el framework Owl genera errores 
NotFoundError: Failed to execute removeChild on Node durante operaciones VoIP, 
especificamente al colgar llamadas.

Caracteristicas:
- Intercepta y silencia errores de removeChild de Owl
- No afecta la funcionalidad normal de la aplicacion
- Logging detallado para debugging
- Instalacion y desinstalacion sin efectos secundarios

Desarrollado por Cositt Technology
    """,
    'category': 'Technical',
    'author': 'Cositt Technology',
    'website': 'https://cositt.net',
    'license': 'LGPL-3',
    'depends': ['base', 'web'],
    'data': [],
    'assets': {
        'web.assets_common': [
            'CS_Monkey_Path_RemoveChild/static/src/js/voip_safe_patch.js',
        ],
        'web.assets_backend': [
            'CS_Monkey_Path_RemoveChild/static/src/js/voip_safe_patch.js',
        ],
        'web.assets_frontend': [
            'CS_Monkey_Path_RemoveChild/static/src/js/voip_safe_patch.js',
        ],
    },
    'installable': True,
    'application': False,
    'auto_install': False,
    'sequence': 100,
}
