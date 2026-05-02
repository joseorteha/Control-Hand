#include <Adafruit_NeoPixel.h>

#define PIN 6
#define NUMPIXELS 2
Adafruit_NeoPixel pixels(NUMPIXELS, PIN, NEO_GRB + NEO_KHZ800);

// Sensores
const int trigger1 = 2;
const int echo1 = 3;
const int trigger2 = 4;
const int echo2 = 5;

long duration;

// 🎨 Colores (estilo Apple)
uint32_t IDLE, PLAY, VOL, SCROLL, ERRORC;

int getDistance(int trigger, int echo) {
  int suma = 0;
  for (int i=0;i<4;i++){
    digitalWrite(trigger, LOW); delayMicroseconds(2);
    digitalWrite(trigger, HIGH); delayMicroseconds(10);
    digitalWrite(trigger, LOW);
    duration = pulseIn(echo, HIGH, 30000);
    int d = duration * 0.034 / 2;
    if (d == 0 || d > 50) d = 50;
    suma += d; delay(5);
  }
  return suma/4;
}

void setBoth(uint32_t c){
  pixels.setPixelColor(0, c);
  pixels.setPixelColor(1, c);
  pixels.show();
}

void setup() {
  Serial.begin(9600);

  pinMode(trigger1, OUTPUT);
  pinMode(echo1, INPUT);
  pinMode(trigger2, OUTPUT);
  pinMode(echo2, INPUT);

  pixels.begin();
  IDLE   = pixels.Color(180,180,180);
  PLAY   = pixels.Color(80,140,255);
  VOL    = pixels.Color(100,220,160);
  SCROLL = pixels.Color(170,120,255);
  ERRORC = pixels.Color(255,80,80);

  setBoth(IDLE);
}

void loop() {
  int distL = getDistance(trigger1, echo1);
  int distR = getDistance(trigger2, echo2);

  // ENTER (ambas cerca)
  if (distL < 15 && distR < 15) {
    Serial.println("ENTER");
    setBoth(pixels.Color(255,255,255)); delay(150);
    setBoth(IDLE); delay(500);
    return;
  }

  // PLAY/PAUSE (ambas medio)
  if (distL > 20 && distL < 30 && distR > 20 && distR < 30) {
    Serial.println("PLAY");
    setBoth(PLAY); delay(400);
    setBoth(IDLE);
    return;
  }

  // IZQUIERDA = volumen
  if (distL < 20) {
    pixels.setPixelColor(0, VOL); // solo oreja izq
    pixels.setPixelColor(1, IDLE);
    pixels.show();

    if (distL < 15) Serial.println("VOL_UP");
    else            Serial.println("VOL_DOWN");

    delay(250);
    setBoth(IDLE);
    return;
  }

  // DERECHA = scroll / pantalla
  if (distR < 20) {
    pixels.setPixelColor(1, SCROLL); // solo oreja der
    pixels.setPixelColor(0, IDLE);
    pixels.show();

    if (distR < 15)        Serial.println("FULL");
    else if (distR < 25)   Serial.println("SCROLL_DOWN");
    else                   Serial.println("EXIT");

    delay(300);
    setBoth(IDLE);
    return;
  }

  setBoth(IDLE);
  delay(80);
}