# Emanú · Aprendo contigo

App para que niños de 6 a 8 años mejoren atención, memoria y lectura. Tiene una evaluación inicial (papás + 9 juegos con audio) y un programa diario progresivo que se adapta a las respuestas de los papás.

## Carpetas

| Carpeta | Qué contiene |
|---|---|
| `www/` | **La app lista** (web, Android y Hostinger): `index.html`, 734 audios, íconos, modo sin conexión, página `revision.html` para revisar audios. |
| `src/` | Código fuente: `emanu-script.js` (toda la lógica y el contenido), `emanu-template.html` (estilos y estructura) y las fuentes tipográficas. |
| `tools/build.py` | Recompila `www/index.html` a partir de `src/`. |
| `android/` | Proyecto Android (Capacitor). |
| `.github/workflows/android.yml` | En cada push a `master`, GitHub compila **Emanu.apk** y lo publica en *Releases*. |
| `keys/` | Clave de firma fija del APK directo (para que las actualizaciones no borren el progreso). |
| `audio-pipeline/` | Cómo se hicieron los audios en fish.audio: guiones, audios originales (`fuentes/`), y scripts para cortar y alinear. |

## Cómo hacer cambios

1. Editar `src/emanu-script.js` (contenido, juegos, textos).
2. `python3 tools/build.py`
3. Probar: doble clic en `www/index.html` (mejor en Chrome).
4. Subir a `master` → en unos minutos aparece el APK nuevo en *Releases*.

## Publicar

- **Hostinger:** subir el contenido de `www/` a la carpeta del dominio (con SSL activo para el modo sin conexión).
- **Android directo:** descargar `Emanu.apk` desde *Releases* → instalar en la tablet.
- **Play Store:** cargar los secretos `EMANU_KEYSTORE_BASE64`, `EMANU_STORE_PASSWORD`, `EMANU_KEY_ALIAS`, `EMANU_KEY_PASSWORD`; el flujo genera también `Emanu-playstore.aab`.

## Audios

Voces de fish.audio: **Camila** (instrucciones, palabras, cuentos, letras) y **Narradora Infantil Clara** (Brotito). Cada guion se genera de una vez con pausas `[long-break]`; luego se transcribe con Whisper, se alinea cada frase con su código (`audio-pipeline/dp.py`) y se corta (`cutset.py`). El nombre de cada archivo es su código, por ejemplo `pal_gato.mp3`, `cue_4_p2.mp3`, `let_p.mp3`.
