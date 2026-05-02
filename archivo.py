import serial
import time
import pyautogui

arduino = serial.Serial('COM6', 9600, timeout=1)
time.sleep(2)

modo = "juegos"  # cambia a "video" si quieres

acciones_juegos = {
    "ENTER": "enter",
    "VOL_UP": "up",
    "VOL_DOWN": "down",
    "FULL": "right",
    "SCROLL_DOWN": "left",
    "EXIT": "esc",
}

acciones_video = {
    "ENTER": "space",
    "VOL_UP": "volumeup",
    "VOL_DOWN": "volumedown",
    "FULL": "right",
    "SCROLL_DOWN": "left",
    "EXIT": "esc",
}

while True:
    if arduino.in_waiting > 0:
        cmd = arduino.readline().decode(errors='ignore').strip().upper()
        print(cmd)

        # 🎮 MODO JUEGOS
        if modo == "juegos":
            tecla = acciones_juegos.get(cmd)
            if tecla:
                pyautogui.press(tecla)

        # 🎥 MODO VIDEO
        elif modo == "video":
            tecla = acciones_video.get(cmd)
            if tecla:
                pyautogui.press(tecla)