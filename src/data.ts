// Años: negativos = a.C., positivos = d.C.
// Base cronológica: Texto Masorético (Gn 5 y 11) + cronología conservadora
// (Éxodo en 1446 a.C. según 1 Re 6:1; templo de Salomón 966 a.C.;
//  430 años en Egipto según Éx 12:40; Abraham nace cuando Taré tiene 130 años, Gn 11:32 + Hch 7:4 + Gn 12:4).
// Con estos datos la Creación cae en ≈4174 a.C. y el Diluvio en ≈2518 a.C.

export type Category =
  | "antediluviano"
  | "postdiluviano"
  | "patriarca"
  | "exodo"
  | "jueces"
  | "reyes"
  | "profetas"
  | "nt";

export type Certainty = "exacta" | "biblica" | "estimada";

export interface Person {
  name: string;
  birth: number;
  death: number;
  age: number; // edad al morir
  cat: Category;
  cert: Certainty;
  ref: string;
  note: string;
}

export const CATEGORIES: Record<Category, { label: string; color: string; soft: string }> = {
  antediluviano: { label: "Antediluvianos", color: "#e11d48", soft: "#ffe4e6" },
  postdiluviano: { label: "Postdiluvianos", color: "#ea580c", soft: "#ffedd5" },
  patriarca: { label: "Patriarcas", color: "#ca8a04", soft: "#fef9c3" },
  exodo: { label: "Éxodo y Conquista", color: "#16a34a", soft: "#dcfce7" },
  jueces: { label: "Jueces", color: "#0d9488", soft: "#ccfbf1" },
  reyes: { label: "Reyes", color: "#2563eb", soft: "#dbeafe" },
  profetas: { label: "Profetas y Sacerdotes", color: "#7c3aed", soft: "#ede9fe" },
  nt: { label: "Nuevo Testamento", color: "#db2777", soft: "#fce7f3" },
};

export const CERTAINTY: Record<Certainty, string> = {
  exacta: "Edad y fechas derivadas directamente de genealogías bíblicas",
  biblica: "Edad declarada en la Biblia; fechas absolutas aproximadas",
  estimada: "Edad y fechas estimadas por la tradición y los historiadores",
};

const C = 4174; // año a.C. de la Creación (AM 0)
const am = (y: number) => -(C - y);

export const PEOPLE: Person[] = [
  // ---------- Antediluvianos (Génesis 5) ----------
  { name: "Adán", birth: am(0), death: am(930), age: 930, cat: "antediluviano", cert: "exacta", ref: "Gn 5:3-5", note: "Primer hombre. Engendró a Set a los 130 años." },
  { name: "Set", birth: am(130), death: am(1042), age: 912, cat: "antediluviano", cert: "exacta", ref: "Gn 5:6-8", note: "Engendró a Enós a los 105 años." },
  { name: "Enós", birth: am(235), death: am(1140), age: 905, cat: "antediluviano", cert: "exacta", ref: "Gn 5:9-11", note: "En sus días se comenzó a invocar el nombre del Señor (Gn 4:26)." },
  { name: "Cainán", birth: am(325), death: am(1235), age: 910, cat: "antediluviano", cert: "exacta", ref: "Gn 5:12-14", note: "Engendró a Mahalaleel a los 70 años." },
  { name: "Mahalaleel", birth: am(395), death: am(1290), age: 895, cat: "antediluviano", cert: "exacta", ref: "Gn 5:15-17", note: "Engendró a Jared a los 65 años." },
  { name: "Jared", birth: am(460), death: am(1422), age: 962, cat: "antediluviano", cert: "exacta", ref: "Gn 5:18-20", note: "Segundo más longevo después de Matusalén." },
  { name: "Enoc", birth: am(622), death: am(987), age: 365, cat: "antediluviano", cert: "exacta", ref: "Gn 5:21-24; He 11:5", note: "No murió: «Dios se lo llevó». Vivió 365 años en la tierra." },
  { name: "Matusalén", birth: am(687), death: am(1656), age: 969, cat: "antediluviano", cert: "exacta", ref: "Gn 5:25-27", note: "El hombre más longevo de la Biblia. Murió el año del Diluvio." },
  { name: "Lamec", birth: am(874), death: am(1651), age: 777, cat: "antediluviano", cert: "exacta", ref: "Gn 5:28-31", note: "Padre de Noé; murió 5 años antes del Diluvio." },
  { name: "Noé", birth: am(1056), death: am(2006), age: 950, cat: "antediluviano", cert: "exacta", ref: "Gn 5:32; 7:6; 9:28-29", note: "Tenía 600 años en el Diluvio; vivió 350 años después." },

  // ---------- Postdiluvianos (Génesis 11) ----------
  { name: "Sem", birth: am(1558), death: am(2158), age: 600, cat: "postdiluviano", cert: "exacta", ref: "Gn 11:10-11", note: "Engendró a Arfaxad dos años después del Diluvio. Contemporáneo de Abraham por 150 años." },
  { name: "Arfaxad", birth: am(1658), death: am(2096), age: 438, cat: "postdiluviano", cert: "exacta", ref: "Gn 11:12-13", note: "La Septuaginta añade a un segundo Cainán después de él (Lc 3:36)." },
  { name: "Sala", birth: am(1693), death: am(2126), age: 433, cat: "postdiluviano", cert: "exacta", ref: "Gn 11:14-15", note: "Engendró a Heber a los 30 años." },
  { name: "Heber", birth: am(1723), death: am(2187), age: 464, cat: "postdiluviano", cert: "exacta", ref: "Gn 11:16-17", note: "De su nombre deriva «hebreo». Sobrevivió a Abraham." },
  { name: "Peleg", birth: am(1757), death: am(1996), age: 239, cat: "postdiluviano", cert: "exacta", ref: "Gn 10:25; 11:18-19", note: "«En sus días fue repartida la tierra» (Babel)." },
  { name: "Reu", birth: am(1787), death: am(2026), age: 239, cat: "postdiluviano", cert: "exacta", ref: "Gn 11:20-21", note: "Las vidas se acortan drásticamente tras Babel." },
  { name: "Serug", birth: am(1819), death: am(2049), age: 230, cat: "postdiluviano", cert: "exacta", ref: "Gn 11:22-23", note: "Engendró a Nacor a los 30 años." },
  { name: "Nacor", birth: am(1849), death: am(1997), age: 148, cat: "postdiluviano", cert: "exacta", ref: "Gn 11:24-25", note: "Abuelo de Abraham." },
  { name: "Taré", birth: am(1878), death: am(2083), age: 205, cat: "postdiluviano", cert: "exacta", ref: "Gn 11:26-32", note: "Murió en Harán; Abraham partió después (Hch 7:4)." },

  // ---------- Patriarcas ----------
  { name: "Abraham", birth: -2166, death: -1991, age: 175, cat: "patriarca", cert: "exacta", ref: "Gn 12:4; 21:5; 25:7", note: "Padre de la fe. Tuvo a Isaac a los 100 años." },
  { name: "Sara", birth: -2156, death: -2029, age: 127, cat: "patriarca", cert: "exacta", ref: "Gn 17:17; 23:1", note: "Única mujer cuya edad de muerte registra la Biblia." },
  { name: "Ismael", birth: -2080, death: -1943, age: 137, cat: "patriarca", cert: "exacta", ref: "Gn 16:16; 25:17", note: "Nació cuando Abraham tenía 86 años." },
  { name: "Isaac", birth: -2066, death: -1886, age: 180, cat: "patriarca", cert: "exacta", ref: "Gn 21:5; 35:28", note: "Tuvo a Jacob y Esaú a los 60 años." },
  { name: "Jacob (Israel)", birth: -2006, death: -1859, age: 147, cat: "patriarca", cert: "exacta", ref: "Gn 25:26; 47:9,28", note: "Entró en Egipto a los 130 años (1876 a.C.)." },
  { name: "Leví", birth: -1919, death: -1782, age: 137, cat: "patriarca", cert: "biblica", ref: "Éx 6:16", note: "Hijo de Jacob y Lea; padre de la tribu sacerdotal." },
  { name: "José", birth: -1915, death: -1805, age: 110, cat: "patriarca", cert: "exacta", ref: "Gn 41:46; 45:6; 50:26", note: "Nació cuando Jacob tenía 91 años. Gobernador de Egipto." },
  { name: "Coat", birth: -1885, death: -1752, age: 133, cat: "patriarca", cert: "biblica", ref: "Éx 6:18; Gn 46:11", note: "Bajó a Egipto con Jacob siendo niño." },
  { name: "Amram", birth: -1660, death: -1523, age: 137, cat: "patriarca", cert: "biblica", ref: "Éx 6:20", note: "Padre de Moisés, Aarón y María. Fechas aproximadas." },
  { name: "Job", birth: -2100, death: -1890, age: 210, cat: "patriarca", cert: "estimada", ref: "Job 42:16", note: "Vivió 140 años tras su prueba; la tradición le da ~210 en total. Época patriarcal." },

  // ---------- Éxodo y Conquista ----------
  { name: "María (hermana)", birth: -1536, death: -1407, age: 129, cat: "exodo", cert: "estimada", ref: "Éx 2:4; Nm 20:1", note: "Murió en Cades el año 40 del desierto. Edad estimada." },
  { name: "Aarón", birth: -1529, death: -1406, age: 123, cat: "exodo", cert: "exacta", ref: "Éx 7:7; Nm 33:39", note: "Primer sumo sacerdote. Murió en el monte Hor." },
  { name: "Moisés", birth: -1526, death: -1406, age: 120, cat: "exodo", cert: "exacta", ref: "Éx 7:7; Dt 34:7", note: "«Sus ojos nunca se oscurecieron». 40 años en Egipto, 40 en Madián, 40 en el desierto." },
  { name: "Josué", birth: -1500, death: -1390, age: 110, cat: "exodo", cert: "biblica", ref: "Jos 24:29", note: "Sucesor de Moisés; conquista de Canaán." },
  { name: "Caleb", birth: -1484, death: -1380, age: 104, cat: "exodo", cert: "estimada", ref: "Jos 14:7-10", note: "Tenía 85 años en el reparto de la tierra; muerte no registrada." },

  // ---------- Jueces ----------
  { name: "Otoniel", birth: -1370, death: -1290, age: 80, cat: "jueces", cert: "estimada", ref: "Jue 3:9-11", note: "Primer juez; venció a Cusán-Risataim de Mesopotamia. La tierra tuvo paz 40 años." },
  { name: "Ehud", birth: -1340, death: -1260, age: 80, cat: "jueces", cert: "estimada", ref: "Jue 3:15-30", note: "Juez zurdo; derrotó a Eglón de Moab. Paz de 80 años (Jue 3:30)." },
  { name: "Débora", birth: -1265, death: -1185, age: 80, cat: "jueces", cert: "estimada", ref: "Jue 4-5", note: "Profetisa y jueza; con Barak venció a Jabín y Sísara. Paz de 40 años (Jue 5:31)." },
  { name: "Gedeón", birth: -1215, death: -1140, age: 75, cat: "jueces", cert: "estimada", ref: "Jue 6-8", note: "Venció a Madián con 300 hombres; paz de 40 años (Jue 8:28)." },
  { name: "Jefté", birth: -1175, death: -1115, age: 60, cat: "jueces", cert: "estimada", ref: "Jue 11-12", note: "Juez de Galaad; venció a los amonitas. Citado en Hch 11:12." },
  { name: "Sansón", birth: -1125, death: -1085, age: 40, cat: "jueces", cert: "estimada", ref: "Jue 13-16", note: "Nazareo; juzgó 20 años «en días de los filisteos»; murió derrumbando el templo de Dagón." },
  { name: "Rut", birth: -1155, death: -1075, age: 80, cat: "jueces", cert: "estimada", ref: "Rut 1-4", note: "Moabita, bisabuela de David. La Biblia no registra sus edades; fechas estimadas." },
  { name: "Elí", birth: -1168, death: -1070, age: 98, cat: "jueces", cert: "biblica", ref: "1 S 4:15-18", note: "Sacerdote y juez 40 años. Murió al saber de la captura del Arca." },
  { name: "Samuel", birth: -1105, death: -1015, age: 90, cat: "jueces", cert: "estimada", ref: "1 S 1-25", note: "Último juez y profeta; ungió a Saúl y David." },
  { name: "Booz", birth: -1180, death: -1090, age: 90, cat: "jueces", cert: "estimada", ref: "Rt 2-4", note: "Esposo de Rut, bisabuelo de David. Fechas estimadas." },

  // ---------- Reyes ----------
  { name: "Saúl", birth: -1080, death: -1010, age: 70, cat: "reyes", cert: "estimada", ref: "1 S 13:1; Hch 13:21", note: "Primer rey de Israel; reinó ~40 años (Hch 13:21)." },
  { name: "David", birth: -1040, death: -970, age: 70, cat: "reyes", cert: "biblica", ref: "2 S 5:4", note: "Rey a los 30 años, reinó 40 años." },
  { name: "Salomón", birth: -990, death: -931, age: 59, cat: "reyes", cert: "estimada", ref: "1 R 11:42", note: "Reinó 40 años (970–931 a.C.); construyó el Templo en 966." },
  { name: "Roboam", birth: -972, death: -914, age: 58, cat: "reyes", cert: "biblica", ref: "1 R 14:21", note: "Empezó a reinar a los 41 años; reinó 17. División del reino." },
  { name: "Joiada (sacerdote)", birth: -926, death: -796, age: 130, cat: "profetas", cert: "biblica", ref: "2 Cr 24:15", note: "Sumo sacerdote; el último registro bíblico de vida >120 años." },
  { name: "Uzías (Azarías)", birth: -808, death: -740, age: 68, cat: "reyes", cert: "biblica", ref: "2 R 15:2", note: "Rey a los 16 años, reinó 52 (con corregencias)." },
  { name: "Ezequías", birth: -740, death: -686, age: 54, cat: "reyes", cert: "biblica", ref: "2 R 18:2; 20:6", note: "Rey a los 25, reinó 29. Dios le añadió 15 años." },
  { name: "Manasés", birth: -709, death: -642, age: 67, cat: "reyes", cert: "biblica", ref: "2 R 21:1", note: "Rey a los 12 años; el reinado más largo de Judá (55 años)." },
  { name: "Josías", birth: -648, death: -609, age: 39, cat: "reyes", cert: "biblica", ref: "2 R 22:1", note: "Rey a los 8 años; murió en Meguido frente al faraón Necao." },

  // ---------- Profetas ----------
  { name: "Elías", birth: -910, death: -848, age: 62, cat: "profetas", cert: "estimada", ref: "1 R 17 – 2 R 2", note: "Arrebatado al cielo en un torbellino. Edad desconocida." },
  { name: "Eliseo", birth: -890, death: -795, age: 95, cat: "profetas", cert: "estimada", ref: "2 R 2-13", note: "Profetizó ~60 años; murió en tiempos de Joás de Israel." },
  { name: "Isaías", birth: -765, death: -686, age: 79, cat: "profetas", cert: "estimada", ref: "Is 1:1", note: "Profetizó bajo Uzías, Jotam, Acaz y Ezequías. Según la tradición murió bajo Manasés." },
  { name: "Jeremías", birth: -647, death: -570, age: 77, cat: "profetas", cert: "estimada", ref: "Jer 1:1-6", note: "Llamado siendo joven en el año 13 de Josías (627 a.C.)." },
  { name: "Daniel", birth: -620, death: -535, age: 85, cat: "profetas", cert: "estimada", ref: "Dn 1:1-6; 10:1", note: "Deportado a Babilonia en 605 a.C.; vivió hasta el 3er año de Ciro." },
  { name: "Esdras", birth: -500, death: -430, age: 70, cat: "profetas", cert: "estimada", ref: "Esd 7", note: "Escriba; regresó a Jerusalén en 458 a.C." },
  { name: "Nehemías", birth: -480, death: -410, age: 70, cat: "profetas", cert: "estimada", ref: "Neh 1-13", note: "Reconstruyó los muros de Jerusalén en 445 a.C." },

  // ---------- Nuevo Testamento ----------
  { name: "Ana (profetisa)", birth: -88, death: 0, age: 88, cat: "nt", cert: "estimada", ref: "Lc 2:36-37", note: "Viuda de 84 años (o 84 años de viudez) al presentar a Jesús." },
  { name: "Juan el Bautista", birth: -5, death: 29, age: 33, cat: "nt", cert: "estimada", ref: "Lc 1; Mt 14", note: "Nació ~6 meses antes que Jesús; decapitado por Herodes Antipas." },
  { name: "Jesús de Nazaret", birth: -5, death: 30, age: 33, cat: "nt", cert: "estimada", ref: "Mt 2; Lc 3:23", note: "Nació antes de la muerte de Herodes (4 a.C.); ~30 años al iniciar su ministerio." },
  { name: "Pedro", birth: -1, death: 64, age: 65, cat: "nt", cert: "estimada", ref: "Jn 21:18-19", note: "Según la tradición, crucificado en Roma bajo Nerón." },
  { name: "Pablo", birth: 5, death: 64, age: 59, cat: "nt", cert: "estimada", ref: "Hch 7:58; Flm 9", note: "Se llama «anciano» en Filemón; ejecutado en Roma." },
  { name: "Juan (apóstol)", birth: 6, death: 100, age: 94, cat: "nt", cert: "estimada", ref: "Jn 21:20-23; Ap 1:9", note: "Según la tradición, el último apóstol vivo; murió en Éfeso." },
];

export const EVENTS: { year: number; label: string }[] = [
  { year: am(0), label: "Creación" },
  { year: am(1656), label: "Diluvio" },
  { year: -2091, label: "Llamado de Abraham" },
  { year: -1876, label: "Jacob a Egipto" },
  { year: -1446, label: "Éxodo" },
  { year: -1050, label: "Reino unido" },
  { year: -966, label: "Templo de Salomón" },
  { year: -931, label: "División del reino" },
  { year: -722, label: "Caída de Samaria" },
  { year: -586, label: "Destrucción de Jerusalén" },
  { year: -538, label: "Regreso del exilio" },
  { year: 30, label: "Crucifixión" },
  { year: 70, label: "Caída del 2º Templo" },
];

export const ERAS: { from: number; to: number; label: string; color: string }[] = [
  { from: am(0), to: am(1656), label: "Antes del Diluvio", color: "#fff1f2" },
  { from: am(1656), to: -2091, label: "Después del Diluvio", color: "#fff7ed" },
  { from: -2091, to: -1876, label: "Patriarcas", color: "#fefce8" },
  { from: -1876, to: -1446, label: "Israel en Egipto", color: "#f7fee7" },
  { from: -1446, to: -1375, label: "Desierto y Conquista", color: "#f0fdf4" },
  { from: -1375, to: -1050, label: "Jueces", color: "#f0fdfa" },
  { from: -1050, to: -586, label: "Monarquía", color: "#eff6ff" },
  { from: -586, to: -400, label: "Exilio y Retorno", color: "#f5f3ff" },
  { from: -400, to: -5, label: "Intertestamentario", color: "#fafafa" },
  { from: -5, to: 110, label: "N.T.", color: "#fdf2f8" },
];

export const MIN_YEAR = -4250;
export const MAX_YEAR = 150;

export const fmtYear = (y: number) => {
  const r = Math.round(y);
  if (r < 0) return `${-r} a.C.`;
  if (r === 0) return `1 a.C.`;
  return `${r} d.C.`;
};
