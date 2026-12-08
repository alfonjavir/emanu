# Emanú · Android

- `www/` es la app (la misma que va a Hostinger).
- Cada vez que se sube un cambio a `main`, GitHub construye **Emanu.apk** (pestaña *Actions* → última ejecución → *Artifacts*).
- Para Play Store: cargar los secretos `EMANU_KEYSTORE_BASE64`, `EMANU_STORE_PASSWORD`, `EMANU_KEY_ALIAS`, `EMANU_KEY_PASSWORD`; entonces también sale **Emanu-playstore.aab**.
- `keys/emanu-debug.keystore` firma siempre igual el APK directo, así las actualizaciones no borran el progreso del niño.
