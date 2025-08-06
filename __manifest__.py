{
    'name': 'Monkey Patch RemoveChild',
    'version': '1.0.0',
    'category': 'Technical/Tools',
    'summary': 'Parche para evitar error removeChild en llamadas VoIP',
    'description': """
        Parche para evitar error 'removeChild' en llamadas VoIP (Odoo Owl).
        
        Este módulo aplica un monkey patch al método Node.prototype.removeChild
        para prevenir errores cuando se intenta eliminar nodos que ya no existen
        en el DOM, especialmente útil en el widget VoIP de Odoo.
    """,
    'author': 'CS',
    'website': '',
    'depends': ['web'],
    'data': [],
    'assets': {
        'web.assets_backend': [
            'cs_Monkey_patch_RemoveChild/static/src/js/voip_safe_patch.js',
        ],
    },
    'installable': True,
    'auto_install': False,
    'application': False,
    'license': 'LGPL-3',
} 