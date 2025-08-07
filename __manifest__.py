{
    'name': 'Monkey Patch RemoveChild',
    'version': '1.0',
    'summary': 'Patch preventivo para errores VText$1.remove de Owl',
    'category': 'Technical',
    'author': 'Cositt Technology',
    'website': 'https://cositt.net',
    'depends': ['base', 'web'],  # AÑADIR WEB como dependencia
    'assets': {
        'web.assets_common': [
            'cs_monkey_patch_removechild/static/src/js/voip_safe_patch.js',
        ],
        'web.assets_backend': [
            'cs_monkey_patch_removechild/static/src/js/voip_safe_patch.js',
        ],
        'web.assets_frontend': [
            'cs_monkey_patch_removechild/static/src/js/voip_safe_patch.js',
        ],
    },
    'installable': True,
    'application': False,
    'auto_install': False,  # Cambiar a False para evitar problemas
}
