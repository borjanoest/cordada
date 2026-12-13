# Cordada: cómo publicarla en tu propia web

Necesitas una cuenta de Google y unos 15 minutos. Todo es gratis con el plan Spark de Firebase.

## 1. Crea el proyecto en Firebase
1. Entra en https://console.firebase.google.com y pulsa **Crear un proyecto** (por ejemplo, `cordada`).
2. En **Compilación → Firestore Database**, pulsa **Crear base de datos**, elige la ubicación `europe-west` y el **modo de producción**.
3. En **Compilación → Authentication → Método de acceso**, activa **Correo electrónico/contraseña**.
4. En **Authentication → Usuarios → Agregar usuario**, crea a Borja y a Alba con su correo y una contraseña.

## 2. Conecta la web con el proyecto
1. En **Configuración del proyecto (rueda dentada) → Tus apps**, pulsa el icono **</>** para añadir una app web.
2. Copia el bloque `firebaseConfig` que te muestra y pégalo en `config.js`.
3. En `config.js`, cambia también los dos correos de `perfilPorEmail`.
4. En `firestore.rules`, pon esos mismos dos correos.

## 3. Publícala
Con la terminal y Node.js instalado:

```
npm install -g firebase-tools
firebase login
cd cordada-web
firebase use --add        (elige tu proyecto)
firebase deploy
```

Al terminar te da el enlace, del tipo **https://tu-proyecto.web.app**. Ábrelo desde el móvil o el ordenador y entra con vuestro usuario. En el móvil puedes usar "Añadir a pantalla de inicio" para tenerla como una app.

### Alternativa sin terminal
Arrastra la carpeta `cordada-web` a https://app.netlify.com/drop. Después:
- En Firebase, **Authentication → Configuración → Dominios autorizados**, añade el dominio que te dé Netlify.
- En Firestore, en la pestaña **Reglas**, pega el contenido de `firestore.rules` y pulsa **Publicar**.

## Notas
- Si `config.js` no está rellenado, la web funciona en **modo local**: guarda los datos solo en ese navegador.
- Los planes y datos de ejemplo desaparecen en cuanto cada perfil registra algo propio.
- Para añadir más personas, crea el usuario en Authentication y añade su correo a `firestore.rules`. Para un perfil nuevo, también hay que añadirlo en `PROFS` dentro de `index.html`.
