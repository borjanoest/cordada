# Cordada

Planificador de alpinismo para Borja y Alba: https://borjanoest.github.io/cordada/

- Los datos se guardan en Firebase (proyecto `cordada-e58e7`, Firestore en Madrid).
- No hay usuarios ni contraseñas: se entra con el **enlace privado** de la cordada (`.../cordada/#c=CLAVE`). Se abre una vez en cada dispositivo y queda recordado. El botón "Copiar enlace" de la cabecera lo vuelve a copiar.
- La clave no está en este repositorio. Solo aparece en las reglas de Firestore (consola de Firebase → Firestore → Reglas) y en vuestro enlace.
- Si alguien ajeno consigue el enlace, cambia la clave en las reglas y genera un enlace nuevo.
- Para publicar cambios, sube los archivos a la rama `main`. GitHub Pages actualiza la web en un par de minutos.
