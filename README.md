# Asamblea General ICU

Sitio público de la Asamblea General de la Iglesia Cristiana Unida. Se reutiliza cada año.

**Para una nueva Asamblea, editar solo `datos.js`:** nombre de la edición, fechas y horarios, dirección, lema, aportes y gráficas (los archivos van en `img/graficas/`). La web y la cuenta regresiva de OBS leen ese archivo.

- `index.html`: la web.
- `cuenta/`: cuenta regresiva para la fuente «Navegador» de OBS, 1920 x 1080. Los tiempos se cambian en la dirección: `cuenta/?cuenta=30&aportes=30&cultos=20&portada=10`. Con `cuenta/?pantalla=aportes` queda fija una pantalla.
- `img/qr-aportes.svg` y el QR dentro de `cuenta/index.html`: cambiarlos solo si cambia la página de aportes.
- `img/compartir.jpg`: imagen que aparece al compartir el enlace.

Estilo: vidrio en capas, luz ambiental y cuadrícula de 8 puntos. Si OBS va lento, usar `cuenta/?ligero`, que quita el desenfoque del vidrio.

No poner aquí notas internas: todo es público.
