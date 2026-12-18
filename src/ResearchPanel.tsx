import { useEffect } from "react";

/* Panel «Investigación profunda» — resumen del dossier con las tablas
   comparativas (MT/LXX/SP), sistemas cronológicos y hallazgos. */

const SECTIONS = [
  { id: "resumen", label: "Resumen" },
  { id: "tradiciones", label: "Trad. textuales" },
  { id: "cronologias", label: "Cronologías" },
  { id: "curva", label: "Curva del declive" },
  { id: "casos", label: "Casos singulares" },
  { id: "historico", label: "Época histórica" },
  { id: "nt", label: "N. T." },
  { id: "conclusiones", label: "Conclusiones" },
  { id: "fuentes", label: "Fuentes" },
];

function H2({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className="scroll-mt-4 border-l-4 border-red-700 pl-3 text-xl font-bold text-stone-900" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
      {children}
    </h2>
  );
}

function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`rounded-2xl border border-stone-300/70 bg-white p-5 shadow-sm ${className}`}>{children}</div>;
}

function Th({ children }: { children: React.ReactNode }) {
  return <th className="whitespace-nowrap bg-stone-800 px-3 py-2 text-left text-[11px] font-semibold uppercase tracking-wide text-amber-50">{children}</th>;
}
function Td({ children, colSpan, rowSpan }: { children: React.ReactNode; colSpan?: number; rowSpan?: number }) {
  return <td className="border-t border-stone-200 px-3 py-1.5 text-[12.5px] text-stone-700" colSpan={colSpan} rowSpan={rowSpan}>{children}</td>;
}

export function ResearchPanel({ onClose }: { onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/60 p-2 backdrop-blur-sm md:p-6" onClick={onClose}>
      <div
        className="relative flex max-h-[94vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl bg-[#f6f3ec] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Cabecera */}
        <div className="flex items-start justify-between gap-4 border-b border-stone-300/70 bg-gradient-to-br from-[#2b1d12] to-[#1c130c] px-6 py-4 text-amber-50">
          <div>
            <p className="text-[10px] uppercase tracking-[0.28em] text-amber-300/80">Dossier de investigación</p>
            <h1 className="mt-1 text-xl font-bold md:text-2xl" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
              ¿Cuánto vivieron realmente los personajes bíblicos?
            </h1>
          </div>
          <button onClick={onClose} className="rounded-full bg-white/10 px-3 py-1.5 text-sm font-semibold text-amber-100 hover:bg-white/20" aria-label="Cerrar">
            ✕ Cerrar
          </button>
        </div>

        {/* Navegación */}
        <div className="flex flex-wrap gap-1.5 border-b border-stone-300/70 bg-white px-4 py-2">
          {SECTIONS.map((s) => (
            <a key={s.id} href={`#${s.id}`} onClick={(e) => {
              e.preventDefault();
              document.getElementById(s.id)?.scrollIntoView({ behavior: "smooth", block: "start" });
            }} className="rounded-full bg-stone-100 px-2.5 py-1 text-[11px] font-medium text-stone-700 hover:bg-amber-100">
              {s.label}
            </a>
          ))}
        </div>

        {/* Contenido */}
        <div className="overflow-y-auto px-4 py-5 md:px-6">
          <div className="space-y-8">

            {/* 1. Resumen */}
            <section className="space-y-3">
              <H2 id="resumen">1 · Resumen ejecutivo</H2>
              <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
                {[
                  ["10", "Superaron los 800 años", "Los diez primeros patriarcas (Génesis 5); todos menos Enoc, antes del Diluvio."],
                  ["969", "Matusalén, el récord", "187 + 182 + 600 = 969: la aritmética lo hace morir el año del Diluvio."],
                  ["~600", "Años de discrepancia", "Entre la Septuaginta y el Masorético hasta el Diluvio (2.242 vs. 1.656)."],
                  ["130", "El último centenario", "Joiada el sacerdote (2 Cr 24:15): la última edad bíblica > 120 años."],
                ].map(([big, lbl, txt]) => (
                  <div key={lbl} className="rounded-xl border border-stone-300/70 bg-white p-4 shadow-sm">
                    <p className="text-2xl font-black text-red-700">{big}</p>
                    <p className="mt-1 text-[10px] font-semibold uppercase tracking-wider text-stone-500">{lbl}</p>
                    <p className="mt-1 text-xs leading-snug text-stone-600">{txt}</p>
                  </div>
                ))}
              </div>
              <Card>
                <ul className="list-disc space-y-2 pl-5 text-sm text-stone-700">
                  <li><b>Las edades están textualmente bien definidas.</b> La Biblia da la edad exacta de muerte de unos 25 personajes; diez viven entre 777 y 969 años (Génesis 5). A partir de Abraham caen a 175, 180, 147, 110, 123, 120… hasta los 70–80 de la época real (Sal 90:10).</li>
                  <li><b>Las edades coinciden entre tradiciones; las cronologías, no.</b> MT, Septuaginta y Samaritano dan casi las mismas edades totales, pero distintas edades al engendrar al hijo siguiente.</li>
                  <li><b>El declive es una curva regular y deliberada</b>: 900 → 400 → 200 → 150 → 120 → 70 años. Sugiere estructura literaria y teológica.</li>
                  <li><b>La arqueología no verifica edades; verifica el marco.</b> Desde el s. IX a.C. las fechas se anclan en fuentes asirias y babilonias y coinciden con el relato bíblico.</li>
                  <li><b>«Realmente» depende de la pregunta:</b> como dato textual, 930/969/175/120 años; como historia, los personajes de época verificable mueren a edades humanas normales.</li>
                </ul>
              </Card>
            </section>

            {/* 2. Tradiciones */}
            <section className="space-y-3">
              <H2 id="tradiciones">2 · Las tres tradiciones textuales</H2>
              <p className="text-sm text-stone-700">
                Las <b>edades totales de vida</b> coinciden casi siempre entre manuscritos; lo que varía son las <b>edades al engendrar al hijo siguiente</b>.
                La Septuaginta (LXX) añade ~100 años a la mayoría; el Pentateuco Samaritano (SP) los recorta. Por eso las cronologías difieren en cientos de años.
              </p>
              <Card className="overflow-x-auto p-0">
                <table className="w-full min-w-[560px] border-collapse">
                  <thead><tr><Th>Patriarca</Th><Th>Engendra (MT)</Th><Th>LXX</Th><Th>SP</Th><Th>Edad total (MT)</Th><Th>Nota</Th></tr></thead>
                  <tbody>
                    <tr><Td>Adán</Td><Td>130</Td><Td>230</Td><Td>130</Td><Td>930</Td><Td rowSpan={5}>La LXX suma +100 años al engendrar; los totales coinciden.</Td></tr>
                    <tr><Td>Set</Td><Td>105</Td><Td>205</Td><Td>105</Td><Td>912</Td></tr>
                    <tr><Td>Enós</Td><Td>90</Td><Td>190</Td><Td>90</Td><Td>905</Td></tr>
                    <tr><Td>Cainán</Td><Td>70</Td><Td>170</Td><Td>70</Td><Td>910</Td></tr>
                    <tr><Td>Mahalaleel</Td><Td>65</Td><Td>165</Td><Td>65</Td><Td>895</Td></tr>
                    <tr><Td>Jared</Td><Td>162</Td><Td>162</Td><Td>62</Td><Td>962</Td><Td>SP: muere el año del Diluvio.</Td></tr>
                    <tr><Td>Enoc</Td><Td>65</Td><Td>165</Td><Td>65</Td><Td>365</Td><Td>No murió: «Dios se lo llevó» (Gn 5:24).</Td></tr>
                    <tr><Td>Matusalén</Td><Td>187</Td><Td>187</Td><Td>67</Td><Td>969</Td><Td>SP: 720 años; muere el año del Diluvio.</Td></tr>
                    <tr><Td>Lamec</Td><Td>182</Td><Td>188/182</Td><Td>53</Td><Td>777</Td><Td>La LXX varía entre 753 y 782 según códices.</Td></tr>
                    <tr><Td>Noé</Td><Td>500</Td><Td>500</Td><Td>500</Td><Td>950</Td><Td>Igual en las tres tradiciones.</Td></tr>
                  </tbody>
                </table>
              </Card>
              <div className="rounded-2xl border border-stone-300/70 border-l-4 border-l-blue-800 bg-white p-4 text-sm text-stone-700 shadow-sm">
                <p className="text-[10px] font-bold uppercase tracking-wider text-blue-800">Consecuencia cronológica</p>
                <ul className="mt-2 list-disc space-y-1 pl-5">
                  <li><b>Masorético:</b> Creación → Diluvio = <b>1.656 años</b>.</li>
                  <li><b>Septuaginta:</b> ≈ <b>2.242–2.256 años</b> (base de la cronología ortodoxa y de Josefo).</li>
                  <li><b>Samaritano:</b> <b>1.307 años</b> — Jared, Matusalén y Lamec mueren todos el año del Diluvio.</li>
                </ul>
                <p className="mt-2">Las dos «llaves» de todo cómputo posterior: los <b>430 años</b> de Éx 12:40 (¿en Egipto o incluyendo Canaán? Gál 3:17) y los <b>480 años</b> de 1 Reyes 6:1. Ussher leyó 215 + 215 y fechó la Creación en 4004 a.C.; la lectura larga del MT (430 en Egipto) da la <b>Creación ≈ 4174 a.C.</b>, que es la que usa esta línea de tiempo.</p>
              </div>
            </section>

            {/* 3. Cronologías */}
            <section className="space-y-3">
              <H2 id="cronologias">3 · Los sistemas cronológicos en competencia</H2>
              <Card className="overflow-x-auto p-0">
                <table className="w-full min-w-[680px] border-collapse">
                  <thead><tr><Th>Hito</Th><Th>Ussher (1650)</Th><Th>MT conservador (esta línea de tiempo)</Th><Th>Crítica académica</Th></tr></thead>
                  <tbody>
                    <tr><Td>Creación</Td><Td>4004 a.C.</Td><Td>≈ 4174 a.C.</Td><Td>No se data (relato teológico)</Td></tr>
                    <tr><Td>Diluvio</Td><Td>2348 a.C.</Td><Td>≈ 2518 a.C.</Td><Td>No se data; paralelos mesopotámicos</Td></tr>
                    <tr><Td>Nacimiento de Abraham</Td><Td>1996 a.C.</Td><Td>2166 a.C.</Td><Td>Bronce Medio (c. 2000–1550) como marco cultural</Td></tr>
                    <tr><Td>Éxodo</Td><Td>1491 a.C.</Td><Td><b>1446 a.C.</b> (1 R 6:1)</Td><Td>c. 1250–1200 a.C. (época ramésida)</Td></tr>
                    <tr><Td>Templo de Salomón</Td><Td>1012 a.C.</Td><Td>967/966 a.C.</Td><Td>967/966 a.C. (consenso)</Td></tr>
                    <tr><Td>Caída de Samaria</Td><Td>—</Td><Td>723/722 a.C.</Td><Td>722/721 a.C. (consenso)</Td></tr>
                    <tr><Td>Caída de Jerusalén</Td><Td>588 a.C.</Td><Td>586 a.C.</Td><Td>587/586 a.C. (consenso)</Td></tr>
                  </tbody>
                </table>
              </Card>
              <div className="rounded-2xl border border-stone-300/70 border-l-4 border-l-emerald-700 bg-white p-4 text-sm text-stone-700 shadow-sm">
                <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-700">Anclajes arqueológicos verificables</p>
                <ul className="mt-2 list-disc space-y-1 pl-5">
                  <li><b>Estela de Mesha</b> e <b>inscripción de Tel Dan</b> (c. 840 a.C.): primera mención extrabíblica de la «Casa de David».</li>
                  <li><b>Salmaneser III:</b> Ahab lucha en Qarqar (853 a.C.); «tributo de Jehú» en el Obelisco Negro (841 a.C.).</li>
                  <li><b>Eclipse del Bur-Sagale (763 a.C.):</b> fija la lista de epónimos asirios y toda la cronología de los reyes.</li>
                  <li><b>Crónicas babilonias</b>: destrucción de Jerusalén (587/586) — coinciden con 2 Reyes 25.</li>
                </ul>
              </div>
            </section>

            {/* 4. Curva */}
            <section className="space-y-3">
              <H2 id="curva">4 · La curva del declive de la longevidad</H2>
              <p className="text-sm text-stone-700">Promedio de edad de muerte por era (cifras del Texto Masorético):</p>
              <Card className="overflow-x-auto p-0">
                <table className="w-full min-w-[560px] border-collapse">
                  <thead><tr><Th>Era</Th><Th>Muestra</Th><Th>Promedio</Th><Th>Mín.–Máx.</Th><Th>Composición</Th></tr></thead>
                  <tbody>
                    <tr><Td>Antediluvios (Gn 5, sin Enoc)</Td><Td>9</Td><Td><b>912</b></Td><Td>777–969</Td><Td>Adán … Noé</Td></tr>
                    <tr><Td>Postdiluvios (Gn 11)</Td><Td>8</Td><Td><b>349</b></Td><Td>148–600</Td><Td>Sem … Nacor</Td></tr>
                    <tr><Td>Patriarcas (Taré–Amram)</Td><Td>10</Td><Td><b>149</b></Td><Td>110–205</Td><Td>Incluye Sara, Ismael, Levi, Coat</Td></tr>
                    <tr><Td>Éxodo y Conquista</Td><Td>3</Td><Td><b>118</b></Td><Td>110–123</Td><Td>Aarón, Moisés, Josué</Td></tr>
                    <tr><Td>Jueces y sacerdotes</Td><Td>3</Td><Td><b>106</b></Td><Td>90–130</Td><Td>Elí, Samuel, Joiada</Td></tr>
                    <tr><Td>Monarquía</Td><Td>8</Td><Td><b>61</b></Td><Td>39–70</Td><Td>Saúl … Josías</Td></tr>
                    <tr><Td>Nuevo Testamento</Td><Td>6</Td><Td><b>62</b></Td><Td>33–94</Td><Td>Ana, Juan B., Jesús, Pedro, Pablo, Juan</Td></tr>
                  </tbody>
                </table>
              </Card>
              <p className="text-sm text-stone-700">
                La caída es notablemente regular y converge en el umbral de <b>Salmo 90:10</b> («setenta años, y si hay vigor, ochenta»), anticipado por <b>Génesis 6:3</b> («serán sus días ciento veinte años»). La Biblia misma «sabe» que sus números antiguos son extraordinarios.
              </p>
            </section>

            {/* 5. Casos singulares */}
            <section className="space-y-3">
              <H2 id="casos">5 · Casos singulares</H2>
              <div className="grid gap-3 md:grid-cols-2">
                {[
                  ["Matusalén (969)", "187 + 182 + 600 = 969: muere exactamente el año del Diluvio en la aritmética del MT. La vida humana más larga termina donde empieza el juicio."],
                  ["Enoc (365)", "Los días del año solar. Único que no muere: «anduvo con Dios, y no estuvo más» (Gn 5:24; He 11:5). Su edad parece elegida por su simbolismo calendárico."],
                  ["Lamec (777)", "Tres veces siete, frente al «setenta veces siete» del otro Lamec, el descendiente de Caín (Gn 4:24). Los números de Génesis son también teología poética."],
                  ["Sem (600)", "Contemporáneo de Abraham durante ~150 años según la cronología del MT; muere cuando Isaac tiene ~50."],
                  ["Joiada (130)", "«Lleno de días, a los ciento treinta años» (2 Cr 24:15), s. IX a.C.: la última edad bíblica por encima de 120, ya en época de normalidad demográfica."],
                  ["Moisés (120)", "120 años en tres actos de 40 (Egipto, Madián, desierto), muriendo «con su vista no gastada» (Dt 34:7): cumple al pie de la letra el límite de Gn 6:3."],
                ].map(([t, d]) => (
                  <Card key={t}>
                    <h3 className="font-bold text-stone-900">{t}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-stone-600">{d}</p>
                  </Card>
                ))}
              </div>
            </section>

            {/* 6. Época histórica */}
            <section className="space-y-3">
              <H2 id="historico">6 · Época histórica: lo que se puede fechar</H2>
              <Card className="overflow-x-auto p-0">
                <table className="w-full min-w-[620px] border-collapse">
                  <thead><tr><Th>Personaje</Th><Th>Edad</Th><Th>Fechas (Thiele)</Th><Th>Certeza</Th></tr></thead>
                  <tbody>
                    <tr><Td>David</Td><Td>~70</Td><Td>1010–970 a.C. (rey a los 30, 2 S 5:4)</Td><Td>Reinado verificable</Td></tr>
                    <tr><Td>Salomón</Td><Td>~59</Td><Td>970–931 a.C. (templo: 967/966)</Td><Td>Reinado verificable</Td></tr>
                    <tr><Td>Acab</Td><Td>—</Td><Td>874–853 a.C. (muerto en Qarqar)</Td><Td>Confirmado por asiriología</Td></tr>
                    <tr><Td>Joiada</Td><Td>130</Td><Td>s. IX a.C.</Td><Td>Edad bíblica</Td></tr>
                    <tr><Td>Ezequías</Td><Td>54</Td><Td>715–686 a.C. (15 años añadidos, Is 38)</Td><Td>Reinado verificable</Td></tr>
                    <tr><Td>Josías</Td><Td>39</Td><Td>640–609 a.C. (muerto en Meguido)</Td><Td>Reinado verificable</Td></tr>
                    <tr><Td>Daniel</Td><Td>~85</Td><Td>deportado en 605 a.C. (Dn 1)</Td><Td>Estimada</Td></tr>
                  </tbody>
                </table>
              </Card>
              <p className="text-sm text-stone-700">Desde la inscripción de Tel Dan (c. 840 a.C.) y los anales asirios en adelante, la trama bíblica —dinastías, guerras, exilios— se corresponde con la historia del Cercano Oriente. Por eso la línea de tiempo marca cada barra como <b>exacta</b> (genealogías), <b>bíblica</b> (edad declarada) o <b>estimada</b> (tradición).</p>
            </section>

            {/* 7. NT */}
            <section className="space-y-3">
              <H2 id="nt">7 · El Nuevo Testamento</H2>
              <Card className="overflow-x-auto p-0">
                <table className="w-full min-w-[620px] border-collapse">
                  <thead><tr><Th>Personaje</Th><Th>Edad</Th><Th>Fechas</Th><Th>Evidencia</Th></tr></thead>
                  <tbody>
                    <tr><Td><b>Jesús de Nazaret</b></Td><Td>33–39</Td><Td>6–4 a.C. – 30/33 d.C.</Td><Td>Muerte de Herodes (4 a.C.); «año 15 de Tiberio» = 28/29 (Lc 3:1-2); «año 46 del templo» (Jn 2:20); Pilato (26–36).</Td></tr>
                    <tr><Td>Juan el Bautista</Td><Td>~33</Td><Td>m. c. 31–32</Td><Td>Lc 1; Mt 14.</Td></tr>
                    <tr><Td>Ana la profetisa</Td><Td>84*</Td><Td>s. I a.C.</Td><Td>Lc 2:36-37 (*o 84 años de viudez).</Td></tr>
                    <tr><Td>Pedro</Td><Td>~65</Td><Td>m. 64–68</Td><Td>Tradicionalmente crucificado bajo Nerón (Jn 21:18-19).</Td></tr>
                    <tr><Td>Pablo</Td><Td>~60</Td><Td>c. 5 – 64/67</Td><Td>«Anciano» (Flm 9); juicio ante Galio, 51–52 (inscripción de Delfos).</Td></tr>
                    <tr><Td>Juan (apóstol)</Td><Td>~90</Td><Td>m. c. 100</Td><Td>Tradición: murió en Éfeso (Jn 21:20-23).</Td></tr>
                  </tbody>
                </table>
              </Card>
              <p className="text-sm text-stone-700">El NT <b>no registra ni una sola edad de muerte</b>: todo dato numérico es reconstrucción histórica —la más sólida del canon, anclada en la historia romana (Tiberio, Pilato, Nerón, el eclipse lunar que fija la muerte de Herodes).</p>
            </section>

            {/* 8. Conclusiones */}
            <section className="space-y-3">
              <H2 id="conclusiones">8 · Conclusiones</H2>
              <Card>
                <ul className="list-disc space-y-2 pl-5 text-sm text-stone-700">
                  <li><b>Según el texto:</b> Adán 930, Matusalén 969, Noé 950, Sem 600, Abraham 175, Sara 127, Isaac 180, Jacob 147, José 110, Moisés 120, Aarón 123, Josué 110, Elí 98, Joiada 130, Jesús ~33. Cifras claras y estables entre manuscritos.</li>
                  <li><b>Según la historia:</b> las fechas absolutas son sólidas desde c. 1000 a.C. (muy firmes desde 750 a.C.). Antes, los sistemas varían: el Éxodo entre 1491 y 1250 a.C.</li>
                  <li><b>Según la demografía:</b> en el Bronce/Hierro se vivía 30–50 años de media; los personajes de época histórica mueren a los 50–70. Las edades de 800–900 pertenecen al registro teológico-literario del mundo primigenio.</li>
                  <li><b>El patrón importa más que la cifra:</b> un declive regular 900 → 175 → 120 → 70, con números simbólicos (365, 777, 969) y un límite declarado (Gn 6:3; Sal 90:10). La Biblia narra la longevidad como una historia que enseña.</li>
                </ul>
              </Card>
            </section>

            {/* 9. Fuentes */}
            <section className="space-y-3 pb-4">
              <H2 id="fuentes">9 · Fuentes principales</H2>
              <Card>
                <ul className="list-disc space-y-1.5 pl-5 text-xs text-stone-600">
                  <li>Biblia: Gn 5, 10-11; Éx 6:14-25, 12:40; Nm 33:39; Dt 34:7; Jos 24:29; Jue; Rut; 1-2 S; 1-2 R; 1-2 Cr; Job 42:16; Sal 90:10; Lc 1-3; Jn 2:20; Hch 7; 13; Gál 3:16-17; Flm 9; He 11:5.</li>
                  <li>Wikipedia: <i>Genealogies of Genesis</i>, <i>Chronology of the Bible</i>, <i>Ussher chronology</i>, <i>Kings of Israel and Judah</i>, <i>Chronology of Jesus</i>.</li>
                  <li>J. Ussher, <i>Annales Veteris Testamenti</i> (1650–1654).</li>
                  <li>E. R. Thiele, <i>The Mysterious Numbers of the Hebrew Kings</i> (1951; 3.ª ed. 1983).</li>
                  <li>R. C. Young, «Ussher, Explained and Corrected», <i>Bible and Spade</i> 31.2 (2018).</li>
                  <li>K. A. Kitchen, <i>On the Reliability of the Old Testament</i> (2003); J. K. Hoffmeier, <i>Israel in Egypt</i> (1996).</li>
                  <li>Josefo, <i>Antigüedades</i> I; Listas de Reyes Sumerios; anales asirios (Salmaneser III, Sargón II); crónicas de Nabucodonosor; cilindro de Ciro.</li>
                  <li>Del dossier completo: <b>investigacion.html</b> / <b>investigacion.docx</b> en el workspace.</li>
                </ul>
              </Card>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
