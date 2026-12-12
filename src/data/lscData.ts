export const KINESIA_IMAGES = {
  logoK:
    'https://lh3.googleusercontent.com/aida/ALJJyrBpS21IQ4YuC2e8ESMp-uhdudPtIDFaIdmYJ_wfKq84aAnTe-01B-wdPKIrM4SLWpKb4RkjsE-FpR4sJKttUunojbYDhEsp6UcJstsRr0C5WcEfkN3BBBShWDNg_nakLMOzsiJ0YAA6H-iOWRgS9x20vfh6g_hYpvmgepo2GLaOkhWWa8UNxNVMmMe80KF4pHGJI0CyNUu8b6o_jL1DaKC9q72CFF-GQaUya8PVt-QU13Zpvw',
  mascotK:
    'https://lh3.googleusercontent.com/aida/ALJJyrB-KJwpHkUFQrG4O-snKcagI_79MGr3vUjPl3jIKVt_XjrVc2QocTolQ2Hl-gj_z10cH2awB1VjZZbpKnoYbmrHDzvIRy3iHOrw2WsmeRSGLDBiSZB6sx8oB_M5am_a7VjMEsgU5OHgDugMtV9QIPflUkSFhbmyoi_0guKRQluNzMmKkzqgTiB3p4YYpoMGFN0KU3l0OlyQjiM_XQQBNFVqrGY6dObaXQt-7v0nkFW1zvIBwa9yMM2vELA',
  kinoWaving:
    'https://lh3.googleusercontent.com/aida/ALJJyrA7fD7H0xlNGQsqB19UK7FJOhzceyKKH_VknA3TE0OAYIK_aeHqxg0B8QKi5aNf_fon1WuXRy3Kzd7F4dLKvMQ29iMARZkIiBz1QiiaOlFKnlvh68WFSD3UtcTllW5U8KHSyUWfsGAtjPVjJsqeFwtOU026Y5eKHVWdS54Y7CLOIl7Kcst3Met6OQg77dgb4qdELIFVaniTTnMRtFODTmglgAbSBW_jXNrI65A82i0xVP4ec-7l',
  kinoCelebrating:
    'https://lh3.googleusercontent.com/aida/ALJJyrB3CUNUtcDxPICMeV9KKgF8x3nWYU4awUKthVwKs7IuZMjUTBaTrbwuN9Xdqi-wUWOd6ksJTbE6mUpDys-27NsFM1DDhby57i4_jYascTYCHL2bAp8U3PY_d1zYn8zA6XSM48qvilzpB248QxWayTkaOMP28C3CKCj8jy1UUxqsGNLrf7JH-p0_8fHwDqzOniBKu4aUfHOmdfhLHATdeM4uFMwYmuU1n2GrLRLvQ2_LAISgWoRnrYVSrvg',
  kinoPlaying:
    'https://lh3.googleusercontent.com/aida/ALJJyrCH8HoKDSArPfLb2x9MUaE7aSjdoPVKTJwHAbaK0xiu4gwQnzjOK4sd2uyBBfYVVbrHUtq2aiDR3Lu-gWjKjkok-0vljV4mvnvfJ_VEs4Ckke0X7f6HAleGRGa4CA1yq3a4ov2RWG_YRxmWgu6h_Y_l1tiKZAPn-gI02MD3SuuqvCv1cOqNFqjeMhvO3L1J7qWTppViidEjGALogxx0Kc4VLjrJB-A0s8LgUF8sI4KMSelwV2YJ',
} as const;

export type SignCategory = 'vocales' | 'abecedario' | 'saludos';

export interface LscSign {
  id: string;
  label: string;
  category: SignCategory;
  shortHint: string;
  howTo: string;
  tip: string;
  dynamic?: boolean;
}

export const LSC_SIGNS: LscSign[] = [
  // Vocales
  {
    id: 'A',
    label: 'A',
    category: 'vocales',
    shortHint: 'Puño cerrado, pulgar al costado',
    howTo: 'Cierra los cuatro dedos sobre la palma formando un puño firme y apoya el pulgar pegado al costado del dedo índice.',
    tip: 'El pulgar no cubre los otros dedos; apunta hacia arriba al lado de la mano.',
  },
  {
    id: 'E',
    label: 'E',
    category: 'vocales',
    shortHint: 'Dedos curvados hacia el pulgar',
    howTo: 'Flexiona las yemas de los cuatro dedos hacia la parte superior de la palma y dobla el pulgar por debajo.',
    tip: 'Imagina que sostienes una pequeña esfera sin apretar del todo el puño.',
  },
  {
    id: 'I',
    label: 'I',
    category: 'vocales',
    shortHint: 'Meñique extendido hacia arriba',
    howTo: 'Cierra los dedos índice, medio y anular con el pulgar encima y estira únicamente el dedo meñique hacia arriba.',
    tip: 'Mantén la palma mirando al frente para distinguirla de la letra J.',
  },
  {
    id: 'O',
    label: 'O',
    category: 'vocales',
    shortHint: 'Círculo con todos los dedos',
    howTo: 'Une las puntas de los cuatro dedos con la punta del pulgar dibujando un óvalo limpio.',
    tip: 'Asegúrate de que se vea el espacio circular en el centro.',
  },
  {
    id: 'U',
    label: 'U',
    category: 'vocales',
    shortHint: 'Índice y medio juntos arriba',
    howTo: 'Extiende el índice y el dedo medio pegados entre sí apuntando hacia arriba; cierra los demás con el pulgar.',
    tip: 'A diferencia de la V, ambos dedos permanecen completamente unidos.',
  },

  // Abecedario (G, H, I, J, K + letras para deletreo)
  {
    id: 'B',
    label: 'B',
    category: 'abecedario',
    shortHint: 'Palma abierta, pulgar doblado',
    howTo: 'Junta los cuatro dedos estirados hacia arriba con la palma al frente y cruza el pulgar sobre el centro de la palma.',
    tip: 'Los dedos van bien unidos sin dejar espacios.',
  },
  {
    id: 'C',
    label: 'C',
    category: 'abecedario',
    shortHint: 'Mano en forma de arco',
    howTo: 'Curva los cuatro dedos juntos y enfrenta el pulgar abajo formando la silueta de la letra C.',
    tip: 'Muestra la mano de perfil suave para que se lea la curva.',
  },
  {
    id: 'D',
    label: 'D',
    category: 'abecedario',
    shortHint: 'Índice arriba, círculo abajo',
    howTo: 'Levanta el dedo índice recto mientras el pulgar toca las puntas de los dedos medio, anular y meñique.',
    tip: 'Forma un óvalo limpio debajo del índice levantado.',
  },
  {
    id: 'F',
    label: 'F',
    category: 'abecedario',
    shortHint: 'Índice y pulgar unidos, 3 arriba',
    howTo: 'Une las yemas del pulgar y el índice formando un aro y deja los dedos medio, anular y meñique estirados.',
    tip: 'Los tres dedos extendidos pueden separarse ligeramente.',
  },
  {
    id: 'G',
    label: 'G',
    category: 'abecedario',
    shortHint: 'Índice y pulgar horizontales',
    howTo: 'Apunta el índice hacia un lado con el pulgar paralelo encima o al costado; cierra los demás dedos.',
    tip: 'La palma gira ligeramente hacia ti, como señalando el tamaño de algo pequeño.',
  },
  {
    id: 'H',
    label: 'H',
    category: 'abecedario',
    shortHint: 'Índice y medio horizontales',
    howTo: 'Extiende juntos el índice y el dedo medio apuntando hacia un lado en posición horizontal.',
    tip: 'Es como la letra U acostada horizontalmente.',
  },
  {
    id: 'J',
    label: 'J',
    category: 'abecedario',
    shortHint: 'Meñique traza curva en el aire',
    howTo: 'Parte de la posición de la letra I y dibuja con el meñique un trazo curvo hacia abajo y adentro.',
    tip: 'El movimiento en gancho diferencia la J de la I.',
    dynamic: true,
  },
  {
    id: 'K',
    label: 'K',
    category: 'abecedario',
    shortHint: 'Índice y medio en V, pulgar entre ambos',
    howTo: 'Levanta índice y medio en forma de V y apoya la yema del pulgar justo en la base entre ambos dedos.',
    tip: '¡La letra insignia de KINESIA! Es la seña que hace Kino en la portada.',
  },
  {
    id: 'L',
    label: 'L',
    category: 'abecedario',
    shortHint: 'Índice arriba y pulgar al lado',
    howTo: 'Forma un ángulo recto de 90 grados estirando el índice hacia arriba y el pulgar hacia un costado.',
    tip: 'Los dedos medio, anular y meñique quedan doblados en la palma.',
  },
  {
    id: 'M',
    label: 'M',
    category: 'abecedario',
    shortHint: 'Tres dedos sobre el pulgar',
    howTo: 'Dobla los dedos índice, medio y anular hacia adelante cubriendo el pulgar recogido debajo.',
    tip: 'Las tres puntas visibles representan los tres trazos de la M.',
  },
  {
    id: 'N',
    label: 'N',
    category: 'abecedario',
    shortHint: 'Dos dedos sobre el pulgar',
    howTo: 'Dobla los dedos índice y medio hacia adelante por encima del pulgar; anular y meñique quedan cerrados.',
    tip: 'Dos puntas arriba para recordar la forma de la N.',
  },
  {
    id: 'P',
    label: 'P',
    category: 'abecedario',
    shortHint: 'Como la K apuntando abajo',
    howTo: 'Haz la configuración de la letra K e inclina la muñeca hacia adelante para que el índice apunte hacia abajo.',
    tip: 'El pulgar sigue apoyado contra el dedo medio.',
  },
  {
    id: 'R',
    label: 'R',
    category: 'abecedario',
    shortHint: 'Índice y medio cruzados',
    howTo: 'Levanta los dedos índice y medio y cruza el dedo medio por detrás o sobre el índice.',
    tip: 'Mantén los dedos firmes hacia arriba.',
  },
  {
    id: 'S',
    label: 'S',
    category: 'abecedario',
    shortHint: 'Puño cerrado, pulgar al frente',
    howTo: 'Cierra todos los dedos en puño y cruza el pulgar horizontalmente por delante de los nudillos.',
    tip: 'A diferencia de la A, aquí el pulgar va al frente cubriendo los dedos.',
  },
  {
    id: 'T',
    label: 'T',
    category: 'abecedario',
    shortHint: 'Pulgar entre índice y medio',
    howTo: 'Cierra el puño colocando el pulgar asomado entre el dedo índice y el dedo medio.',
    tip: 'Un solo nudillo del índice sobresale sobre el pulgar.',
  },
  {
    id: 'V',
    label: 'V',
    category: 'abecedario',
    shortHint: 'Índice y medio separados en V',
    howTo: 'Extiende el dedo índice y el dedo medio separados formando una V clara; cierra anular y meñique.',
    tip: 'Mantén la palma mirando al frente.',
  },
  {
    id: 'Z',
    label: 'Z',
    category: 'abecedario',
    shortHint: 'Índice dibuja una Z en el aire',
    howTo: 'Con el dedo índice extendido, traza en el aire una línea horizontal, diagonal y horizontal.',
    tip: 'Haz el trazo continuo a la altura del hombro.',
    dynamic: true,
  },

  // Saludos y expresiones cotidianas LSC
  {
    id: 'HOLA',
    label: 'Hola',
    category: 'saludos',
    shortHint: 'Mano abierta junto a la frente',
    howTo: 'Lleva los dedos juntos cerca de la sien o frente y abre la mano suavemente hacia afuera con una sonrisa.',
    tip: 'La expresión facial amable hace parte esencial de la seña en LSC.',
    dynamic: true,
  },
  {
    id: 'GRACIAS',
    label: 'Gracias',
    category: 'saludos',
    shortHint: 'Mano desde el mentón hacia adelante',
    howTo: 'Apoya las yemas de los dedos planos cerca de la barbilla y desplaza la mano suavemente hacia adelante.',
    tip: 'Acompaña el gesto con un leve asentimiento de cabeza.',
    dynamic: true,
  },
  {
    id: 'POR_FAVOR',
    label: 'Por favor',
    category: 'saludos',
    shortHint: 'Palmas juntas o círculo en el pecho',
    howTo: 'Une las palmas frente al pecho o desliza la palma abierta en un pequeño movimiento suave hacia el interlocutor.',
    tip: 'Gestos pausados transmiten cortesía en la conversación.',
    dynamic: true,
  },
  {
    id: 'BUENOS_DIAS',
    label: 'Buenos días',
    category: 'saludos',
    shortHint: 'Seña de "bueno" + sol subiendo',
    howTo: 'Primero lleva la mano desde la boca hacia adelante ("bueno") y luego eleva la mano abierta simulando el amanecer.',
    tip: 'Combina dos señas breves en un solo flujo natural.',
    dynamic: true,
  },
  {
    id: 'COLOMBIA',
    label: 'Colombia',
    category: 'saludos',
    shortHint: 'Puño en C junto al rostro/hombro',
    howTo: 'Forma la letra C con la mano dominante y realiza un corto movimiento firme a la altura del pecho o mejilla.',
    tip: 'La seña identifica el país con orgullo en la comunidad sorda colombiana.',
    dynamic: true,
  },
];

export const SIGN_MAP: Record<string, LscSign> = Object.fromEntries(
  LSC_SIGNS.map((s) => [s.id, s])
);

export interface LearningNode {
  id: string;
  title: string;
  subtitle: string;
  xpReward: number;
  signIds: string[];
  requiresLessonId?: string;
}

export const LEARNING_PATH_NODES: LearningNode[] = [
  {
    id: 'vocales',
    title: 'Vocales en LSC',
    subtitle: 'A, E, I, O, U',
    xpReward: 30,
    signIds: ['A', 'E', 'I', 'O', 'U'],
  },
  {
    id: 'letras-ghijk',
    title: 'Letras G, H, I, J, K',
    subtitle: 'Incluye la seña K de KINESIA',
    xpReward: 40,
    signIds: ['G', 'H', 'I', 'J', 'K'],
  },
  {
    id: 'tu-nombre',
    title: 'Tu nombre en señas',
    subtitle: 'Deletrea tu nombre letra a letra',
    xpReward: 50,
    signIds: ['C', 'A', 'M', 'I', 'L'],
    requiresLessonId: 'letras-ghijk',
  },
  {
    id: 'saludos',
    title: 'Saludos cotidianos',
    subtitle: 'Hola, Gracias, Por favor y más',
    xpReward: 45,
    signIds: ['HOLA', 'GRACIAS', 'POR_FAVOR', 'BUENOS_DIAS', 'COLOMBIA'],
    requiresLessonId: 'tu-nombre',
  },
];

export interface BadgeInfo {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export const BADGES: BadgeInfo[] = [
  {
    id: 'vocales-master',
    title: 'Maestro de Vocales',
    description: 'Completaste las 5 vocales en LSC.',
    icon: 'record_voice_over',
  },
  {
    id: 'k-explorer',
    title: 'Insignia de la K',
    description: 'Dominaste las letras G, H, I, J y K.',
    icon: 'workspace_premium',
  },
  {
    id: 'name-signer',
    title: 'Mi Nombre en LSC',
    description: 'Deletreaste tu nombre en Lenguaje de Señas.',
    icon: 'badge',
  },
  {
    id: 'memory-champ',
    title: 'Mente Ágil',
    description: 'Ganaste una partida de Memoria LSC.',
    icon: 'extension',
  },
  {
    id: 'spelling-pro',
    title: 'Deletreo Veloz',
    description: 'Completaste el reto de Deletreo rápido.',
    icon: 'spellcheck',
  },
  {
    id: 'kino-daily',
    title: 'Reto Semanal Kino',
    description: 'Completaste el reto diario de Kino.',
    icon: 'local_fire_department',
  },
];

export const SPELLING_WORDS = [
  'KINO',
  'SOL',
  'CAFE',
  'HOLA',
  'AMOR',
  'CASA',
  'MESA',
  'VIDA',
  'LUNA',
];
