import type {Tramo} from '../base';
import {EscBeber, EscEstomago, EscIntestino, EscSangre} from '../EscenasA';
import {EscCTA, EscNoLlena, EscOMS, EscPancreas, EscReserva} from '../EscenasB';
import {EscCaluru} from '../EscenasC';

// Reel de referencia del estilo «cine». Cada tramo dice qué frases del guion cubre y qué escena lo dibuja.
export const tramos: Tramo[] = [
  {de: 0, a: 1, C: EscBeber}, {de: 2, a: 3, C: EscEstomago}, {de: 4, a: 4, C: EscIntestino}, {de: 5, a: 5, C: EscSangre},
  {de: 6, a: 6, C: EscPancreas}, {de: 7, a: 7, C: EscReserva}, {de: 8, a: 8, C: EscNoLlena}, {de: 9, a: 9, C: EscOMS},
  {de: 10, a: 11, C: EscCaluru}, {de: 12, a: 12, C: EscCTA},
];
