// Configuración de Cordada.
// 1) Pega aquí los datos de tu app web de Firebase
//    (Consola de Firebase → Configuración del proyecto → Tus apps → Web → Configuración).
// 2) Escribe los correos con los que entraréis Borja y Alba.
window.CORDADA_CONFIG = {
  firebase: {
    apiKey: "PEGA_AQUI_TU_API_KEY",
    authDomain: "tu-proyecto.firebaseapp.com",
    projectId: "tu-proyecto",
    storageBucket: "tu-proyecto.appspot.com",
    messagingSenderId: "000000000000",
    appId: "1:000000000000:web:0000000000000000"
  },
  // Perfil que se abre al entrar con cada correo (en minúsculas).
  perfilPorEmail: {
    "borja@ejemplo.com": "borja",
    "alba@ejemplo.com": "alba"
  }
};
