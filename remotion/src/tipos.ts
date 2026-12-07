export type Palabra = {palabra: string; inicio: number; fin: number};
export type Expresion = 'neutral' | 'sorpresa' | 'feliz' | 'duda' | 'senala';
export type Lado = {objeto?: string; titulo: string; valor?: string; nota?: string; gana?: boolean};
export type Accion = {tipo: string; objeto?: string; n?: number; nivel?: number; etiqueta?: string; pesa?: 'izq' | 'der'};
export type Escena = {
  tipo: 'hook' | 'dato' | 'versus' | 'lista' | 'frase' | 'puente' | 'cta';
  voz: string;
  inicio: number; // segundos
  fin: number;
  calu?: Expresion;
  titular?: string;
  objetos?: string[];
  chip?: {valor: string; unidad?: string; etiqueta?: string};
  fuente?: string;
  izq?: Lado;
  der?: Lado;
  items?: {texto: string; objeto?: string; valor?: string}[];
  numerada?: boolean;
  pantalla?: string; // imagen en public/app/
  modo?: 'app' | 'envia';
  nota?: string;
  lugar?: 'cocina' | 'super' | 'mesa' | 'parque' | 'cuerpo' | 'noche'; // escenario de fondo
  plano?: 'centro' | 'izq' | 'mini' | 'fuera'; // dónde está Calu
  accion?: string | Accion; // qué está pasando en pantalla mientras habla
};
export type Guion = {
  id: string;
  fondo: 'crema' | 'bosque' | 'salvia';
  audio: string; // ruta relativa a public/
  duracion: number; // segundos
  escenas: Escena[];
  palabras: Palabra[];
};
