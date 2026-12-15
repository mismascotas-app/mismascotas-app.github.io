/* Configuración de Mis Mascotas. La clave "publishable" es pública a propósito:
   la seguridad la ponen las reglas de la base de datos (cada cliente solo ve lo suyo). */
window.APP_CONFIG = {
  url: 'https://qnyxtussnxpooenezqlf.supabase.co',
  key: 'sb_publishable_pSz6_cpnEJRXSijqjttGqA_pCoUHAEu',
  clinic: {
    name: 'Clínica Veterinaria Demo',
    short: 'Clínica Demo',
    address: 'Calle Ejemplo, 1 · Murcia',
    phone: '+34600000000',
    phoneTxt: '600 000 000',
    whatsapp: '34600000000',
    hours: 'L–V 9:30–14:00 y 17:00–20:30 · S 10:00–13:30',
    urgent: 'Llama al teléfono de la clínica',
    map: 'https://www.google.com/maps/search/?api=1&query=Murcia'
  }
};
