import localFont from "next/font/local";
import styles from "./EstudioAbiertoIaChart.module.css";

const instrumentSans = localFont({
  src: "../fonts/estudio-abierto/instrument-sans.woff2",
  weight: "400 600",
  display: "swap",
  preload: false,
  variable: "--font-study-instrument",
});

const archivoBlack = localFont({
  src: "../fonts/estudio-abierto/archivo-black.woff2",
  weight: "400",
  display: "swap",
  preload: false,
  variable: "--font-study-archivo",
});

const emotions = [
  { label: "Interés", value: 57, tone: "interest", bounds: [0, 0, 55.71, 63.10] },
  { label: "Curiosidad", value: 33, tone: "curiosity", bounds: [0, 63.10, 55.71, 36.90] },
  { label: "Entusiasmo", value: 21, tone: "enthusiasm", bounds: [55.71, 0, 44.29, 28.89] },
  { label: "Esperanza", value: 11, tone: "hope", bounds: [55.71, 28.89, 22.14, 30.01] },
  { label: "Preocupación", value: 11, tone: "concern", bounds: [77.86, 28.89, 22.14, 30.01] },
  { label: "Ninguna emoción", value: 9, tone: "neutral", bounds: [55.71, 58.91, 25.69, 21.03] },
  { label: "Confusión", value: 8, tone: "negative", bounds: [55.71, 79.94, 25.69, 20.06] },
  { label: "Nervios", value: 6, tone: "negative", bounds: [81.41, 58.91, 18.59, 21.72] },
  { label: "Miedo", value: 4, tone: "fear", bounds: [81.41, 80.62, 11.54, 19.38] },
  { label: "Escepticismo", value: 2, tone: "skepticism", bounds: [92.95, 80.62, 7.05, 19.38] },
];

const levels = [
  {
    label: "Como Google",
    value: 29,
    tone: "search",
    description: "La uso como si fuera Google: le hago una pregunta, leo lo que responde y listo.",
    path: "M116.00 54.51 A168 168 0 0 1 361.15 152.51 L307.43 168.34 A112 112 0 0 0 144.00 103.01 Z",
    point: [320.7, 129.1],
  },
  {
    label: "Puntual",
    value: 33,
    tone: "task",
    description: "La uso para cosas puntuales que se me repiten: redactar algo, resumir, estudiar, resolver una duda.",
    path: "M370.74 149.69 A178 178 0 0 1 161.86 373.86 L176.00 309.40 A112 112 0 0 0 307.43 168.34 Z",
    point: [204.1, 344.9],
  },
  {
    label: "Avanzado",
    value: 33,
    tone: "advanced",
    description: "La tengo metida en mi día a día: le paso archivos, le doy contexto, le corrijo hasta que quede, y uso más de una herramienta.",
    path: "M159.50 384.61 A189 189 0 0 1 59.31 73.80 L116.63 125.22 A112 112 0 0 0 176.00 309.40 Z",
    point: [67.0, 129.6],
  },
  {
    label: "Agentes",
    value: 5,
    tone: "agent",
    description: "La hago trabajar sola: le he armado asistentes, agentes o automatizaciones, o la he conectado con otros programas.",
    path: "M51.12 66.46 A200 200 0 0 1 100.00 26.79 L144.00 103.01 A112 112 0 0 0 116.63 125.22 Z",
    point: [57.6, 24],
  },
];

const tools = [
  { name: "ChatGPT", segments: [62.4, 27.2, 4.2], uses: 90, paid: 22 },
  { name: "Gemini", segments: [31.8, 44.1, 11.5], uses: 76, paid: 11 },
  { name: "Meta AI", segments: [15.3, 28.8, 23.3], uses: 44, paid: null },
  { name: "Claude", segments: [13.3, 17.3, 14.9], uses: 31, paid: 7 },
  { name: "Copilot", segments: [6, 16.1, 18.7], uses: 22, paid: 2 },
  { name: "Perplexity", segments: [2.2, 7.4, 9.3], uses: 10, paid: 1 },
  { name: "DeepSeek", segments: [2.2, 6.4, 9.9], uses: 9, paid: null },
  { name: "Grok", segments: [1.8, 6, 8.7], uses: 8, paid: 0 },
];

const toolLegend = [
  { tone: "mainTool", label: "Es su principal" },
  { tone: "secondaryTool", label: "La usa, no es la principal" },
  { tone: "formerTool", label: "La probó y la dejó" },
];

function Legend({ entries, className = "" }) {
  return (
    <ul className={`${styles.legend} ${className}`}>
      {entries.map(({ tone, label }) => (
        <li key={tone}>
          <span className={`${styles.swatch} ${styles[tone]}`} aria-hidden="true" />
          {label}
        </li>
      ))}
    </ul>
  );
}

function Emotions() {
  return (
    <>
      <div
        className={styles.treemap}
        role="img"
        aria-label={emotions.map(({ label, value }) => `${label} ${value}%`).join(", ")}
      >
        {emotions.map(({ label, value, tone, bounds: [left, top, width, height] }) => (
          <div
            key={label}
            className={`${styles.tile} ${styles[tone]}`}
            style={{ left: `${left}%`, top: `${top}%`, width: `${width}%`, height: `${height}%` }}
            title={`${label} ${value}%`}
          >
            {tone !== "skepticism" && <span className={styles.tileLabel}>{label}</span>}
            <span className={styles.tileValue}>{value}%</span>
          </div>
        ))}
      </div>
      <Legend
        entries={[
          { tone: "interest", label: "Positivas" },
          { tone: "concern", label: "Negativas" },
          { tone: "neutral", label: "Neutral" },
        ]}
      />
    </>
  );
}

function Depth() {
  return (
    <div className={styles.depthLayout}>
      <svg className={styles.donut} viewBox="-10 -10 420 420" aria-hidden="true">
        {levels.map(({ label, value, tone, path, point: [x, y] }) => (
          <g className={styles[tone]} key={label}>
            <path d={path} />
            {tone !== "agent" && (
              <circle cx={x} cy={y} r="25" fill="#fff" fillOpacity=".22" stroke="#fff" strokeOpacity=".7" />
            )}
            <text x={x} y={y + 5.5}>{value}%</text>
          </g>
        ))}
      </svg>
      <ul className={styles.levels}>
        {levels.map(({ label, value, tone, description }) => (
          <li key={label}>
            <div className={styles.levelHeading}>
              <span className={`${styles.swatch} ${styles[tone]}`} aria-hidden="true" />
              <b>{label}</b>
              <span className={styles.levelValue}>{value}%</span>
            </div>
            <p>“{description}”</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Tools() {
  return (
    <>
      <Legend entries={toolLegend} className={styles.toolLegend} />
      <div role="table" aria-label="Uso y pago por herramienta" className={styles.toolsTable}>
        <div role="row" className={`${styles.toolRow} ${styles.toolHeader}`}>
          <span role="columnheader"><span className="sr-only">Herramienta</span></span>
          <span role="columnheader"><span className="sr-only">Distribución de uso</span></span>
          <span role="columnheader">La usa</span>
          <span role="columnheader">Paga su versión</span>
        </div>
        {tools.map(({ name, segments, uses, paid }) => (
          <div role="row" key={name} className={styles.toolRow}>
            <span role="rowheader" className={styles.toolName}>{name}</span>
            <div role="cell">
              <span className="sr-only">
                {segments.map((value, index) => `${toolLegend[index].label}: ${value}%`).join(", ")}
              </span>
              <div className={styles.toolBar} aria-hidden="true">
                {segments.map((value, index) => (
                  <span key={toolLegend[index].tone} className={styles[toolLegend[index].tone]} style={{ width: `${value}%` }} />
                ))}
              </div>
            </div>
            <span role="cell" className={styles.toolUses}>{uses}%</span>
            <span role="cell">{paid === null ? "—" : `${paid}%`}</span>
          </div>
        ))}
      </div>
    </>
  );
}

const charts = {
  emotions: {
    question: "¿Qué sientes cuando piensas en la inteligencia artificial?",
    Content: Emotions,
  },
  depth: {
    question: "¿Cuál de estas frases se parece más a cómo usas la inteligencia artificial?",
    Content: Depth,
  },
  tools: {
    question: "¿Cuál es tu situación con cada una de estas herramientas? ¿Pagas por alguna?",
    Content: Tools,
  },
};

export default function EstudioAbiertoIaChart({ chart }) {
  const { question, Content } = charts[chart];
  const titleId = `estudio-ia-${chart}-titulo`;

  return (
    <figure
      className={`${styles.figure} ${instrumentSans.variable} ${archivoBlack.variable}`}
      data-study-chart={chart}
      aria-labelledby={titleId}
    >
      <div className={styles.chart}>
        <div id={titleId} className={styles.question}>{question}</div>
        <Content />
      </div>
    </figure>
  );
}
