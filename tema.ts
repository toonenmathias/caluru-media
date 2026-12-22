import {loadFont} from '@remotion/google-fonts/Poppins';
export const {fontFamily} = loadFont('normal', {weights: ['500', '600', '700', '800'], subsets: ['latin', 'latin-ext']});
export const C = {
  crema: '#F1EDE2', cremaOsc: '#E3DCCB', bosque: '#284938', bosqueOsc: '#1C352A', salvia: '#A9BFA4', salviaCl: '#D5E0D0',
  ambar: '#F2B544', coral: '#E4572E', tinta: '#1E2A24', blanco: '#FFFFFF', piel: '#E3A77B', pielSombra: '#CF8F63', pelo: '#3A2A20',
};
export const W = 1080;
export const H = 1920;
export const FPS = 30;
export type Tema = {fondo: string; pared: string; linea: string; texto: string; suave: string; tarjeta: string; textoTarjeta: string; encimera: string};
export const TEMAS: Record<string, Tema> = {
  crema: {fondo: C.crema, pared: '#F6F3EA', linea: '#E2DBC9', texto: C.bosque, suave: '#5E7568', tarjeta: C.blanco, textoTarjeta: C.tinta, encimera: '#D9CFB8'},
  bosque: {fondo: C.bosque, pared: '#2D5240', linea: '#35604B', texto: C.crema, suave: '#BFD0C3', tarjeta: C.crema, textoTarjeta: C.tinta, encimera: '#1C352A'},
  cocina: {fondo: C.crema, pared: '#F6F3EA', linea: '#E2DBC9', texto: C.bosque, suave: '#5E7568', tarjeta: C.blanco, textoTarjeta: C.tinta, encimera: '#D9CFB8'},
  super: {fondo: '#E9F0EC', pared: '#E9F0EC', linea: '#C3D3C9', texto: C.bosqueOsc, suave: '#4E6657', tarjeta: C.blanco, textoTarjeta: C.tinta, encimera: '#BFD0C3'},
  mesa: {fondo: '#F5E9D6', pared: '#F5E9D6', linea: '#EFDFC6', texto: C.bosque, suave: '#5E7568', tarjeta: C.blanco, textoTarjeta: C.tinta, encimera: '#C9A77C'},
  parque: {fondo: '#DDF0EE', pared: '#DDF0EE', linea: '#B5D6A8', texto: C.bosqueOsc, suave: '#4E6657', tarjeta: C.blanco, textoTarjeta: C.tinta, encimera: '#8DBB7C'},
  noche: {fondo: '#1F2F4D', pared: '#1F2F4D', linea: '#2C3F63', texto: C.crema, suave: '#BFD0C3', tarjeta: C.crema, textoTarjeta: C.tinta, encimera: '#121B2D'},
  cuerpo: {fondo: '#F7D5CA', pared: '#F7D5CA', linea: '#F0B9AC', texto: '#4A211B', suave: '#7A4A42', tarjeta: C.blanco, textoTarjeta: C.tinta, encimera: '#E9A898'},
  salvia: {fondo: C.salviaCl, pared: '#DCE6D7', linea: '#C4D3BE', texto: C.bosqueOsc, suave: '#4E6657', tarjeta: C.blanco, textoTarjeta: C.tinta, encimera: '#A9BFA4'},
};
