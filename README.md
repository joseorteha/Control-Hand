
# Control Hand

Proyecto interactivo con Arduino, Python y una aplicación web educativa. El sistema usa dos sensores ultrasónicos para detectar gestos de la mano y convertirlos en comandos de teclado para controlar juegos y funciones multimedia.

## Requisitos

- Node.js 18 o superior.
- Python 3.10 o superior.
- Arduino IDE.
- Placa Arduino Uno compatible.
- 2 sensores ultrasónicos HC-SR04.
- Librerías de Arduino: `Adafruit NeoPixel`.
- Librerías de Python: `pyserial` y `pyautogui`.

## Instalación local

1. Clona el repositorio.
2. Abre una terminal en la carpeta del proyecto.
3. Instala las dependencias de la app web:

```bash
npm install
```

4. Instala las dependencias de Python:

```bash
pip install pyserial pyautogui
```

5. Abre Arduino IDE y carga el archivo [arduino.ino](arduino.ino).
6. Verifica que tengas instalada la librería **Adafruit NeoPixel** desde el Library Manager del Arduino IDE.

## Ejecutar la aplicación web

En una terminal ejecuta:

```bash
npm run dev
```

La aplicación se abrirá en modo desarrollo con Vite.

## Probar con Arduino y Python

### 1. Subir el código al Arduino

- Abre [arduino.ino](arduino.ino) en el Arduino IDE.
- Conecta la placa por USB.
- Selecciona el puerto COM correcto.
- Sube el programa al Arduino.

### 2. Conectar los sensores

- Sensor 1:
  - VCC a 5V
  - GND a GND
  - TRIG a pin 2
  - ECHO a pin 3
- Sensor 2:
  - VCC a 5V
  - GND a GND
  - TRIG a pin 4
  - ECHO a pin 5

### 3. Ejecutar el puente en Python

El archivo [archivo.py](archivo.py) lee los comandos enviados por el Arduino por puerto serial y los convierte en teclas con `pyautogui`.

Antes de ejecutarlo, revisa esta línea:

```python
arduino = serial.Serial('COM6', 9600, timeout=1)
```

Cambia `COM6` por el puerto real de tu equipo si es necesario.

Luego ejecuta:

```bash
python archivo.py
```

## Flujo de prueba

1. Abre la aplicación web con `npm run dev`.
2. Ejecuta `python archivo.py`.
3. Mantén abierta la ventana del navegador.
4. Acerca o aleja las manos de los sensores.
5. El Arduino enviará comandos como `ENTER`, `VOL_UP`, `VOL_DOWN`, `FULL` y `SCROLL_DOWN`.
6. Python traducirá esos comandos a teclas como `enter`, `up`, `down`, `left`, `right` o `space`.

## Gestos y comandos

Este es el comportamiento que hace el sistema con el código actual:

| Gesto / acción | Distancia detectada | Comando Arduino | Tecla en Python |
| --- | --- | --- | --- |
| Ambas manos muy cerca | Menos de 15 cm en ambos sensores | `ENTER` | `enter` |
| Mano izquierda muy cerca | Menos de 15 cm en el sensor izquierdo | `VOL_UP` | `up` |
| Mano izquierda un poco más lejos | Entre 15 y 20 cm en el sensor izquierdo | `VOL_DOWN` | `down` |
| Mano derecha muy cerca | Menos de 15 cm en el sensor derecho | `FULL` | `right` |
| Mano derecha un poco más lejos | Entre 15 y 20 cm en el sensor derecho | `SCROLL_DOWN` | `left` |
| Ambas manos entre 20 y 30 cm | Rango medio en ambos sensores | `PLAY` | No está asignado en Python |

### Resumen rápido

- `ENTER` abre o confirma.
- `VOL_UP` mueve hacia arriba.
- `VOL_DOWN` mueve hacia abajo.
- `FULL` mueve a la derecha.
- `SCROLL_DOWN` mueve a la izquierda.
- `PLAY` se envía desde Arduino, pero en `archivo.py` todavía no tiene una acción definida.

## Modo de uso

- En el menú, las flechas permiten moverse entre los 3 juegos.
- En las preguntas y en el juego de animales, las flechas cambian la opción enfocada.
- Enter confirma la opción seleccionada.
- En el tren de vocales, las flechas cambian el elemento activo y Enter lo selecciona.

## Notas importantes

- Si el puerto COM no coincide, Python no podrá leer el Arduino.
- Asegúrate de cerrar el Monitor Serial del Arduino IDE antes de ejecutar `archivo.py`, porque no pueden usar el puerto al mismo tiempo.
- Si la app no responde, verifica que el navegador tenga el foco.

## Estructura principal

- [arduino.ino](arduino.ino): lectura de sensores y envío de comandos por Serial.
- [archivo.py](archivo.py): puente entre Arduino y el teclado del sistema.
- [src/app/App.tsx](src/app/App.tsx): navegación general de la aplicación web.
- [src/app/components/MainMenu.tsx](src/app/components/MainMenu.tsx): menú principal.
- [src/app/components/QuestionGame.tsx](src/app/components/QuestionGame.tsx): juego de preguntas.
- [src/app/components/WordGame.tsx](src/app/components/WordGame.tsx): juego de animales.
- [src/app/components/VowelTrainGame.tsx](src/app/components/VowelTrainGame.tsx): tren de vocales.
  