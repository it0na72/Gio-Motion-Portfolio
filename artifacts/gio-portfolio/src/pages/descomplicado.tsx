import { useEffect, useRef, useState, type FormEvent } from "react";
import { useLanguage } from "@/lib/i18n";
import "./descomplicado.css";

/*
 * Hidden landing page for the free PDF "Japonês Descomplicado".
 * Not linked from the portfolio: it exists for Kit / newsletter traffic.
 * The form posts to the API, which forwards the address to Kit; when the
 * Kit keys are missing on Render the page still works and points people
 * at the direct email instead.
 */

const API_BASE = import.meta.env.VITE_API_URL || "/api";
const COURSE_URL = "https://lusonihongo.com";
const CONTACT_EMAIL = "gio@lusonihongo.com";

type Copy = {
  eyebrow: string;
  title: string;
  lead: string;
  label: string;
  placeholder: string;
  button: string;
  sending: string;
  fine: string;
  invalid: string;
  failed: string;
  unavailable: string;
  successTitle: string;
  successBody: string;
  successAgain: string;
  pointsHeading: string;
  points: string[];
  courseEyebrow: string;
  courseTitle: string;
  courseBody: string;
  courseCta: string;
  courseNote: string;
};

const copy: Record<"pt" | "en" | "jp", Copy> = {
  pt: {
    eyebrow: "PDF gratuito",
    title: "Japonês Descomplicado",
    lead: "O essencial do japonês para quem fala português, num PDF que se lê numa tarde. Sem pagamento e sem matrícula: deixas o email e o ficheiro chega à tua caixa de entrada.",
    label: "O teu email",
    placeholder: "tu@email.com",
    button: "Receber o PDF",
    sending: "A enviar",
    fine: "Um email por semana, no máximo. Podes sair com um clique. Se algo falhar, escreve para gio@lusonihongo.com.",
    invalid: "Esse email não parece válido.",
    failed: "Não consegui inscrever-te agora. Tenta outra vez dentro de um minuto.",
    unavailable:
      "A newsletter está temporariamente em baixo. Escreve para gio@lusonihongo.com e envio-te o PDF à mão.",
    successTitle: "Está a caminho.",
    successBody:
      "Confirma a caixa de entrada dentro de um minuto. Se não aparecer, vê em spam ou promoções e marca como seguro, para os próximos não se perderem.",
    successAgain: "Usar outro email",
    pointsHeading: "O que está lá dentro",
    points: [
      "Os três alfabetos por ordem: hiragana, katakana e o primeiro kanji.",
      "Como se lê e como se pronuncia, sem inventar sons que o japonês não tem.",
      "A ordem da frase japonesa, que é onde quase toda a gente encrava.",
      "As expressões que resolvem metade das conversas do dia a dia.",
    ],
    courseEyebrow: "A seguir",
    courseTitle: "Do PDF ao curso completo",
    courseBody:
      "O Japonês Descomplicado é a porta de entrada. O curso da Luso Nihongo pega nisto e leva-te do zero ao avançado, com aulas, exercícios e percursos organizados por objetivo.",
    courseCta: "Ver o curso na Luso Nihongo",
    courseNote: "Plataforma em português, feita para lusófonos.",
  },
  en: {
    eyebrow: "Free PDF",
    title: "Japonês Descomplicado",
    lead: "The essentials of Japanese for Portuguese speakers, in a PDF you can read in an afternoon. No payment, no signup: leave your email and the file lands in your inbox.",
    label: "Your email",
    placeholder: "you@email.com",
    button: "Get the PDF",
    sending: "Sending",
    fine: "One email a week at most. One click to leave. If anything breaks, write to gio@lusonihongo.com.",
    invalid: "That email doesn't look right.",
    failed: "Couldn't sign you up just now. Try again in a minute.",
    unavailable:
      "The newsletter is down for the moment. Email gio@lusonihongo.com and I'll send the PDF by hand.",
    successTitle: "On its way.",
    successBody:
      "Check your inbox within a minute. If it isn't there, look in spam or promotions and mark it as safe so the next ones don't get lost.",
    successAgain: "Use another email",
    pointsHeading: "What's inside",
    points: [
      "The three alphabets in order: hiragana, katakana and your first kanji.",
      "How to read and how to pronounce, without inventing sounds Japanese doesn't have.",
      "The shape of a Japanese sentence, which is where most people stall.",
      "The phrases that cover half of everyday conversation.",
    ],
    courseEyebrow: "Next",
    courseTitle: "From the PDF to the full course",
    courseBody:
      "Japonês Descomplicado is the doorway. The Luso Nihongo course picks it up and takes you from zero to advanced, with lessons, exercises and paths organised by goal.",
    courseCta: "See the course at Luso Nihongo",
    courseNote: "Taught in Portuguese, built for Portuguese speakers.",
  },
  jp: {
    eyebrow: "無料PDF",
    title: "Japonês Descomplicado",
    lead: "ポルトガル語話者のために、日本語の基本だけをまとめたPDFです。半日で読み切れる分量で、支払いも登録も不要。メールアドレスを入れるだけで届きます。",
    label: "メールアドレス",
    placeholder: "you@email.com",
    button: "PDFを受け取る",
    sending: "送信中",
    fine: "メールは週に1通まで。配信停止はワンクリックで。うまくいかない場合は gio@lusonihongo.com までご連絡ください。",
    invalid: "メールアドレスの形式が正しくありません。",
    failed: "いま登録できませんでした。1分ほどおいて、もう一度お試しください。",
    unavailable:
      "メール配信が一時的に止まっています。gio@lusonihongo.com にご連絡いただければ、PDFを直接お送りします。",
    successTitle: "PDFをお送りしました。",
    successBody:
      "1分以内に受信箱をご確認ください。見当たらない場合は、迷惑メールやプロモーションのフォルダもご確認のうえ、安全な送信元として登録してください。",
    successAgain: "別のメールアドレスを使う",
    pointsHeading: "中身",
    points: [
      "三つの文字を順番に。ひらがな、カタカナ、そして最初の漢字。",
      "読み方と発音。日本語にない音を作らずに。",
      "日本語の語順。ここで多くの人がつまずきます。",
      "日常会話の半分をカバーする表現。",
    ],
    courseEyebrow: "次のステップ",
    courseTitle: "PDFから、コースへ",
    courseBody:
      "Japonês Descomplicado は入口です。Luso Nihongo のコースでは、ゼロから上級まで、レッスンと練習問題、目的別の学習ルートで学べます。",
    courseCta: "Luso Nihongo でコースを見る",
    courseNote: "ポルトガル語話者のために作られた、ポルトガル語のプラットフォームです。",
  },
};

type State = "idle" | "sending" | "done";
type Problem = "invalid" | "failed" | "unavailable" | null;

export default function DescomplicadoPage() {
  const { language } = useLanguage();
  const text = copy[language];
  const [email, setEmail] = useState("");
  const [state, setState] = useState<State>("idle");
  const [problem, setProblem] = useState<Problem>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Keep the tab title on the offer, not on the portfolio, and keep the
  // page out of search results even though it is a client-side route.
  useEffect(() => {
    const previous = document.title;
    const timer = window.setTimeout(() => {
      document.title = `${copy[language].title} · PDF gratuito`;
    }, 0);
    // index.html ships a single robots tag; edit it instead of adding a second
    // one, or the static "index, follow" keeps winning.
    const existing = document.querySelector<HTMLMetaElement>(
      'meta[name="robots"]',
    );
    const meta = existing ?? document.createElement("meta");
    const previousRobots = meta.content;
    if (!existing) {
      meta.name = "robots";
      document.head.appendChild(meta);
    }
    meta.content = "noindex, nofollow";
    return () => {
      window.clearTimeout(timer);
      document.title = previous;
      if (existing) meta.content = previousRobots;
      else meta.remove();
    };
  }, [language]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (state === "sending") return;
    const value = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) {
      setProblem("invalid");
      inputRef.current?.focus();
      return;
    }
    setProblem(null);
    setState("sending");
    try {
      const response = await fetch(`${API_BASE}/subscribe`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: value, source: "portfolio-descomplicado" }),
      });
      if (response.ok) {
        setState("done");
        return;
      }
      setState("idle");
      if (response.status === 400) setProblem("invalid");
      else if (response.status === 503 || response.status === 404)
        setProblem("unavailable");
      else setProblem("failed");
    } catch {
      setState("idle");
      setProblem("unavailable");
    }
  }

  return (
    <div className="ds-page">
      <div className="ds-shell">
        <div className="ds-hero">
          <div className="ds-copy">
            <p className="ds-eyebrow">
              <span className="ds-dot" aria-hidden="true" />
              {text.eyebrow}
            </p>
            <h1 className="ds-title">{text.title}</h1>
            <p className="ds-lead">{text.lead}</p>

            {state === "done" ? (
              <div className="ds-success" role="status" aria-live="polite">
                <p className="ds-success-title">{text.successTitle}</p>
                <p className="ds-success-body">{text.successBody}</p>
                <button
                  type="button"
                  className="ds-again"
                  onClick={() => {
                    setState("idle");
                    setEmail("");
                    setProblem(null);
                    window.setTimeout(() => inputRef.current?.focus(), 0);
                  }}
                >
                  {text.successAgain}
                </button>
              </div>
            ) : (
              <form className="ds-form" onSubmit={handleSubmit} noValidate>
                <label className="ds-label" htmlFor="ds-email">
                  {text.label}
                </label>
                <div className="ds-field">
                  <input
                    ref={inputRef}
                    id="ds-email"
                    className="ds-input"
                    type="email"
                    name="email"
                    inputMode="email"
                    autoComplete="email"
                    placeholder={text.placeholder}
                    value={email}
                    onChange={(event) => {
                      setEmail(event.target.value);
                      if (problem) setProblem(null);
                    }}
                    aria-invalid={problem === "invalid"}
                    aria-describedby={problem ? "ds-problem" : "ds-fine"}
                    disabled={state === "sending"}
                  />
                  <button
                    type="submit"
                    className="ds-submit"
                    disabled={state === "sending"}
                  >
                    {state === "sending" ? text.sending : text.button}
                  </button>
                </div>
                {problem && (
                  <p className="ds-problem" id="ds-problem" role="alert">
                    {text[problem]}
                  </p>
                )}
                <p className="ds-fine" id="ds-fine">
                  {text.fine}
                </p>
              </form>
            )}

            <p className="ds-points-heading">{text.pointsHeading}</p>
            <ul className="ds-points">
              {text.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>

          <figure className="ds-cover" aria-hidden="true">
            <div className="ds-cover-inner">
              <span className="ds-cover-mark">Luso Nihongo</span>
              <span className="ds-cover-glyph">あ</span>
              <div className="ds-cover-text">
                <span className="ds-cover-kicker">PDF · gratuito</span>
                <strong>
                  Japonês
                  <br />
                  Descomplicado
                </strong>
                <span className="ds-cover-sub">O essencial para lusófonos</span>
              </div>
            </div>
          </figure>
        </div>

        <section className="ds-course">
          <p className="ds-course-eyebrow">{text.courseEyebrow}</p>
          <h2 className="ds-course-title">{text.courseTitle}</h2>
          <p className="ds-course-body">{text.courseBody}</p>
          <div className="ds-course-actions">
            <a
              className="ds-course-cta"
              href={COURSE_URL}
              target="_blank"
              rel="noreferrer noopener"
            >
              {text.courseCta}
            </a>
            <span className="ds-course-note">{text.courseNote}</span>
          </div>
        </section>

        <p className="ds-foot">
          Luso Nihongo ·{" "}
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        </p>
      </div>
    </div>
  );
}
