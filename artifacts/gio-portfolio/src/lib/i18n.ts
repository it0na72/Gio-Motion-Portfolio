import {
  createContext,
  createElement,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { getDescriptions } from "@/data/descriptions";

export type Language = "en" | "pt" | "jp";

export const languageOptions: {
  code: Language;
  label: string;
  htmlLang: string;
}[] = [
  { code: "en", label: "EN", htmlLang: "en" },
  { code: "pt", label: "PT", htmlLang: "pt" },
  { code: "jp", label: "JP", htmlLang: "ja" },
];

const translations = {
  en: {
    nav: { work: "Work", about: "About", contact: "Contact", home: "Home" },
    navigation: {
      primary: "Primary navigation",
      mobile: "Mobile navigation",
      project: "Project navigation",
      filterWork: "Filter selected work",
      open: "Open navigation",
      close: "Close navigation",
      language: "Language",
      lightMode: "Switch to light mode",
      darkMode: "Switch to dark mode",
    },
    hero: {
      eyebrow: "Independent editor / motion designer",
      editor: "Video editor",
      motion: "Motion designer",
      description:
        "Editing videos, building motion systems, and making things move.",
      based: "Based in Japan",
      availability: "Available worldwide",
    },
    home: {
      selectedWork: "Selected work",
      sectionFirst: "A moving",
      sectionSecond: "picture.",
    },
    filters: { all: "ALL", motion: "MOTION DESIGN", editing: "VIDEO EDITING" },
    work: {
      archiveEyebrow: "Archive / selected work",
      title: "Previous work",
      countSuffix: "projects / currently being filled",
    },
    about: {
      eyebrow: "About / the person behind the timeline",
      titleFirst: "Make it move",
      titleSecond: "with purpose.",
      lead: "Video editor and motion designer based in Japan.",
      copy: "Working from the cut outward, creating films and motion systems with a focus on rhythm, clarity, and detail.",
      photoAlt: "Gio",
      focus: "Focus",
      videoEditing: "Video Editing",
      motionDesign: "Motion Design",
    },
    contact: {
      bandEyebrow: "Have a project in mind?",
      bandTitleFirst: "Let’s make",
      bandTitleSecond: "something move.",
      startConversation: "Start a conversation",
      eyebrow: "Contact / hello",
      title: "Let’s talk.",
      lead: "Make your next idea move.",
      intro:
        "I turn complex ideas from brands and creators into cinematic visual stories. Share what you’re building, who it’s for, and what you need. It takes about 2 minutes; I’ll reply within 3 working days.",
      messageNoted: "Message received.",
      thanks: "I’ll get back to you shortly.",
      confirmationDetails: "You can also contact me directly via email below.",
      emailDirect: "Email Gio directly",
      sendAnother: "Send another",
      name: "Name",
      namePlaceholder: "Your name",
      email: "Email",
      emailPlaceholder: "you@studio.com",
      project: "Project / brand",
      projectPlaceholder: "SaaS brand, artist, creator...",
      clientType: "I am a",
      clientTypes: {
        saas: "SaaS / tech brand",
        creator: "Content creator",
        brand: "Company / product brand",
        other: "Other",
      },
      service: "I'm looking for",
      services: {
        videoEditing: "Video editing",
        motionDesign: "Motion design",
        productVideo: "Product / launch video",
        socialContent: "Social media content",
        ongoing: "Ongoing creative support",
      },
      budget: "Estimated budget (EUR)",
      budgets: {
        under500: "Under €500",
        from500To1000: "€500–€1,000",
        from1000To2500: "€1,000–€2,500",
        from2500To5000: "€2,500–€5,000",
        over5000: "€5,000+",
      },
      deadline: "Target timeline",
      deadlines: {
        under2Weeks: "Within 2 weeks",
        from2To4Weeks: "2–4 weeks",
        from1To2Months: "1–2 months",
        flexible: "Flexible / no fixed deadline",
      },
      deadlineDate: "Exact target date (optional)",
      chooseOption: "Choose an option",
      reference: "Reference link (optional)",
      referencePlaceholder: "https://...",
      message: "Project brief",
      messagePlaceholder:
        "What do you need? Who is it for? Share the format, timeline, and any references...",
      validation: {
        required: "This field is required.",
        invalidName: "Enter a name containing at least one letter.",
        invalidEmail: "Enter a valid email address.",
        invalidUrl: "Enter a valid link starting with http:// or https://.",
        invalidDate: "Enter a valid date.",
        futureDate: "Choose a date in the future.",
      },
      sendMessage: "Send message",
      sending: "Sending...",
      error: "Could not send the message. Please try again.",
    },
    footer: {
      role: "VIDEO EDITOR / MOTION DESIGNER",
      email: "Email",
      backToTop: "Back to top",
      rights: "All rights reserved.",
    },
    model: {
      eyebrow: "Model profile",
      name: "Giovani Oliveira",
      measurements: "Measurements",
      details: "Details",
      height: "Height",
      weight: "Weight",
      chest: "Chest",
      waist: "Waist",
      hips: "Hips",
      shoeSize: "Shoe size",
      shoeSizeValue: "UK 10",
      hair: "Hair",
      eyes: "Eyes",
      nationality: "Nationality",
      nationalityValue: "British / Portuguese",
      location: "Location",
      locationValue: "Tokyo, Japan",
      toBeUpdated: "To be updated",
      galleryEmpty: "Portfolio images will be added soon.",
      privatePageWarning:
        "This is a private page. If you leave it, you will need the link again to return.",
      backToPortfolio: "Go back to the main page",
      openImage: "Open image",
      openVideo: "Play video",
      closeMedia: "Close media",
      imageViewer: "Image viewer",
      videoViewer: "Video player",
    },
    project: {
      notes: "Project notes",
      role: "Role",
      software: "Software",
      client: "Client",
      close: "Close project details",
      openDetails: "Open project details",
      videoError: "This video could not be loaded. Please try again later.",
      additionalMedia: "Additional media",
      previous: "Previous",
      next: "Next",
      backToWork: "Back to work",
      placeholderStatus: "Placeholder project — replace with Gio’s work",
      notFoundEyebrow: "404 / not found",
      notFoundTitle: "No such cut.",
      notFoundBack: "Back to the work",
      projectFilm: "project film",
      videoPreview: "video preview",
      thumbnail: "thumbnail",
      additionalMediaAlt: "additional media",
    },
    media: {
      placeholder: "MEDIA PLACEHOLDER",
      placeholderBadge: "Placeholder",
      openVideo: "Open video larger",
    },
    projectRoles: { motion: "Motion design", editing: "Video editing" },
    projectDescriptions: getDescriptions("en"),
    projectTitles: {
      "project-01": "Spotify Portugal",
      "project-02": "luso日本語 Launch SAAS",
      "project-03": "Everything that happens once",
      "project-04": "Japan Embassy Vlog",
      "project-05": "luso日本語 SAAS - Japanese with Manga",
    },
    notFound: {
      title: "404 Page Not Found",
      body: "Did you forget to add the page to the router?",
    },
  },
  pt: {
    nav: {
      work: "Vídeos",
      about: "Sobre",
      contact: "Contacto",
      home: "Início",
    },
    navigation: {
      primary: "Navegação principal",
      mobile: "Navegação móvel",
      project: "Navegação do projeto",
      filterWork: "Filtrar vídeos",
      open: "Abrir navegação",
      close: "Fechar navegação",
      language: "Idioma",
      lightMode: "Mudar para modo claro",
      darkMode: "Mudar para modo escuro",
    },
    hero: {
      eyebrow: "Editor independente / motion designer",
      editor: "Editor de vídeo",
      motion: "Motion designer",
      description: "A editar vídeos, e a transformar ideias em movimento.",
      based: "Baseado no Japão",
      availability: "Disponível mundialmente",
    },
    home: {
      selectedWork: "Vídeos",
      sectionFirst: "Uma imagem",
      sectionSecond: "em movimento.",
    },
    filters: {
      all: "TODOS",
      motion: "MOTION DESIGN",
      editing: "EDIÇÃO DE VÍDEO",
    },
    work: {
      archiveEyebrow: "Arquivo / vídeos selecionados",
      title: "Vídeos",
      countSuffix: "projetos / em preenchimento",
    },
    about: {
      eyebrow: "Sobre / a pessoa por detrás da timeline",
      titleFirst: "Movimento com",
      titleSecond: "intenção.",
      lead: "Editor de vídeo e motion designer baseado no Japão.",
      copy: "Crio filmes e motion design para empresas e criadores de conteúdo, com foco no ritmo, clareza e no detalhe.",
      photoAlt: "Gio",
      focus: "Áreas",
      videoEditing: "Edição de vídeo",
      motionDesign: "Motion design",
    },
    contact: {
      bandEyebrow: "Algum projecto em mente?",
      bandTitleFirst: "Vamos dar",
      bandTitleSecond: "movimento a algo.",
      startConversation: "Iniciar conversa",
      eyebrow: "Contacto / olá",
      title: "Vamos falar.",
      lead: "Vamos dar vida à tua próxima ideia.",
      intro:
        "Transformo ideias complexas de marcas e criadores em histórias visuais cinematográficas. Conta-me o que estás a construir, para quem e de que precisas. Leva cerca de 2 minutos; respondo em até 3 dias úteis.",
      messageNoted: "Mensagem recebida.",
      thanks: "Entrarei em contacto o mais rápido possível.",
      confirmationDetails:
        "Podes tambem enviar-me um email diretamente se preferires.",
      emailDirect: "Enviar email direto ao Gio",
      sendAnother: "Enviar outra",
      name: "Nome",
      namePlaceholder: "O teu nome",
      email: "Email",
      emailPlaceholder: "tu@email.com",
      project: "Projeto / marca",
      projectPlaceholder: "Marca SaaS, artista, criador...",
      clientType: "Sou",
      clientTypes: {
        saas: "Marca SaaS / tecnologia",
        creator: "Criador de conteúdo",
        brand: "Empresa / marca de produto",
        other: "Outro",
      },
      service: "Procuro",
      services: {
        videoEditing: "Edição de vídeo",
        motionDesign: "Motion design",
        productVideo: "Vídeo de produto / lançamento",
        socialContent: "Conteúdo para redes sociais",
        ongoing: "Apoio criativo recorrente",
      },
      budget: "Investimento estimado (EUR)",
      budgets: {
        under500: "Menos de 500 €",
        from500To1000: "500 €–1.000 €",
        from1000To2500: "1.000 €–2.500 €",
        from2500To5000: "2.500 €–5.000 €",
        over5000: "5.000 €+",
      },
      deadline: "Prazo pretendido",
      deadlines: {
        under2Weeks: "Até 2 semanas",
        from2To4Weeks: "2–4 semanas",
        from1To2Months: "1–2 meses",
        flexible: "Flexível / sem prazo definido",
      },
      deadlineDate: "Data exata pretendida (opcional)",
      chooseOption: "Escolhe uma opção",
      reference: "Link de referência (opcional)",
      referencePlaceholder: "https://...",
      message: "Brief do projeto",
      messagePlaceholder:
        "Do que precisas? Para quem é? Partilha o formato, o prazo e referências que já tenhas...",
      validation: {
        required: "Este campo é obrigatório.",
        invalidName: "Introduz um nome que contenha pelo menos uma letra.",
        invalidEmail: "Introduz um endereço de email válido.",
        invalidUrl: "Introduz um link válido começado por http:// ou https://.",
        invalidDate: "Introduz uma data válida.",
        futureDate: "Escolhe uma data futura.",
      },
      sendMessage: "Enviar mensagem",
      sending: "A enviar...",
      error: "Não foi possível enviar a mensagem. Tente novamente.",
    },
    footer: {
      role: "EDITOR DE VÍDEO / motion designer",
      email: "Email",
      backToTop: "Voltar ao topo",
      rights: "Todos os direitos reservados.",
    },
    model: {
      eyebrow: "Perfil de modelo",
      name: "Giovani Oliveira",
      measurements: "Medidas",
      details: "Informação",
      height: "Altura",
      weight: "Peso",
      chest: "Peito",
      waist: "Cintura",
      hips: "Ancas",
      shoeSize: "Número de calçado",
      shoeSizeValue: "Portugal 44",
      hair: "Cabelo",
      eyes: "Olhos",
      nationality: "Nacionalidade",
      nationalityValue: "Britânica / Portuguesa",
      location: "Localização",
      locationValue: "Tóquio, Japão",
      toBeUpdated: "Por atualizar",
      galleryEmpty: "As fotografias do portefólio serão adicionadas em breve.",
      privatePageWarning:
        "Esta é uma página privada. Se sair, precisará novamente do link para voltar.",
      backToPortfolio: "Voltar à página principal",
      openImage: "Abrir imagem",
      openVideo: "Reproduzir vídeo",
      closeMedia: "Fechar media",
      imageViewer: "Visualizador de imagens",
      videoViewer: "Reprodutor de vídeo",
    },
    project: {
      notes: "Notas do projeto",
      role: "Função",
      software: "Software",
      client: "Cliente",
      close: "Fechar detalhes do projeto",
      openDetails: "Abrir detalhes do projeto",
      videoError:
        "Não foi possível carregar este vídeo. Tenta novamente mais tarde.",
      additionalMedia: "Media adicional",
      previous: "Anterior",
      next: "Seguinte",
      backToWork: "Voltar ao trabalho",
      placeholderStatus: "Projeto de exemplo — substituir pelo trabalho do Gio",
      notFoundEyebrow: "404 / não encontrado",
      notFoundTitle: "Este corte não existe.",
      notFoundBack: "Voltar ao trabalho",
      projectFilm: "filme do projeto",
      videoPreview: "pré-visualização do vídeo",
      thumbnail: "miniatura",
      additionalMediaAlt: "media adicional",
    },
    media: {
      placeholder: "MEDIA DE EXEMPLO",
      placeholderBadge: "Exemplo",
      openVideo: "Ampliar vídeo",
    },
    projectRoles: { motion: "Motion design", editing: "Edição de vídeo" },
    projectDescriptions: getDescriptions("pt"),
    projectTitles: {
      "project-01": "Spotify Portugal",
      "project-02": "luso日本語 Launch SAAS",
      "project-03": "Tudo o que acontece depois",
      "project-04": "Vlog da Embaixada do Japão",
      "project-05": "luso日本語 SAAS - Japonês com Manga",
    },
    notFound: {
      title: "Página 404 não encontrada",
      body: "Esqueceu-se de adicionar a página ao router?",
    },
  },
  jp: {
    nav: {
      work: "制作実績",
      about: "プロフィール",
      contact: "お問い合わせ",
      home: "ホーム",
    },
    navigation: {
      primary: "メインナビゲーション",
      mobile: "モバイルナビゲーション",
      project: "プロジェクトナビゲーション",
      filterWork: "主な制作実績を絞り込む",
      open: "ナビゲーションを開く",
      close: "ナビゲーションを閉じる",
      language: "言語",
      lightMode: "ライトモードに切り替える",
      darkMode: "ダークモードに切り替える",
    },
    hero: {
      eyebrow: "独立系ビデオエディター / モーションデザイナー",
      editor: "ビデオエディター",
      motion: "モーションデザイナー",
      description:
        "映像を編集して、モーションをデザインして、アイデアに動きを与える。",
      based: "日本を拠点に",
      availability: "世界中からの依頼に対応",
    },
    home: {
      selectedWork: "主な制作実績",
      sectionFirst: "映像編集",
      sectionSecond: "",
    },
    filters: {
      all: "すべて",
      motion: "モーションデザイン",
      editing: "映像編集",
    },
    work: {
      archiveEyebrow: "アーカイブ / 主な制作実績",
      title: "制作実績",
      countSuffix: "件 / 準備中",
    },
    about: {
      eyebrow: "プロフィール",
      titleFirst: "意図を持って",
      titleSecond: "動かす。",
      lead: "日本を拠点に活動するビデオエディター／モーションデザイナー。",
      copy: "カットを軸に、リズムと伝わりやすさを大切にしながら、映像編集とモーションデザインを手がけています。細部まで意図を込め、見る人に自然と伝わる表現を目指しています。",
      photoAlt: "Gio",
      focus: "分野",
      videoEditing: "映像編集",
      motionDesign: "モーションデザイン",
    },
    contact: {
      bandEyebrow: "プロジェクトのご相談ですか？",
      bandTitleFirst: "何かを",
      bandTitleSecond: "動かしましょう。",
      startConversation: "相談はこちら",
      eyebrow: "お問い合わせ / こんにちは",
      title: "お気軽にご相談ください。",
      lead: "アイデアに、動きを。",
      intro:
        "ブランドやクリエイターのアイデアを、映像編集とモーションデザインで形にします。ご依頼内容や目的、ご希望の納期などをお聞かせください。フォームの入力は約2分、通常3営業日以内にご返信いたします。",
      messageNoted: "メッセージを受け取りました。",
      thanks: "近日中にご返信いたします。",
      confirmationDetails:
        "直接メールをご希望の場合は、下のリンクをご利用ください。",
      emailDirect: "Gioに直接メールする",
      sendAnother: "別のメッセージを送る",
      name: "お名前",
      namePlaceholder: "お名前",
      email: "メールアドレス",
      emailPlaceholder: "you@studio.com",
      project: "プロジェクト / ブランド",
      projectPlaceholder: "SaaSブランド、アーティスト、クリエイター...",
      clientType: "依頼者",
      clientTypes: {
        saas: "SaaS / テックブランド",
        creator: "コンテンツクリエイター",
        brand: "企業 / プロダクトブランド",
        other: "その他",
      },
      service: "ご希望の内容",
      services: {
        videoEditing: "映像編集",
        motionDesign: "モーションデザイン",
        productVideo: "製品 / ローンチ動画",
        socialContent: "SNSコンテンツ",
        ongoing: "継続的なクリエイティブサポート",
      },
      budget: "ご予算の目安 (JPY)",
      budgets: {
        under500: "¥80,000未満",
        from500To1000: "¥80,000–¥160,000",
        from1000To2500: "¥160,000–¥400,000",
        from2500To5000: "¥400,000–¥800,000",
        over5000: "¥800,000以上",
      },
      deadline: "ご希望の納期",
      deadlines: {
        under2Weeks: "2週間以内",
        from2To4Weeks: "2–4週間",
        from1To2Months: "1–2か月",
        flexible: "柔軟 / 期限なし",
      },
      deadlineDate: "ご希望の具体的な日付 (任意)",
      chooseOption: "選択してください",
      reference: "参考リンク (任意)",
      referencePlaceholder: "https://...",
      message: "プロジェクトの概要",
      messagePlaceholder:
        "必要なもの、対象、形式、スケジュール、参考資料などをご記入ください...",
      validation: {
        required: "この項目は必須です。",
        invalidName: "名前には少なくとも1つの文字を入力してください。",
        invalidEmail: "有効なメールアドレスを入力してください。",
        invalidUrl:
          "http:// または https:// で始まる有効なリンクを入力してください。",
        invalidDate: "有効な日付を入力してください。",
        futureDate: "未来の日付を選択してください。",
      },
      sendMessage: "送信",
      sending: "送信中...",
      error: "メッセージを送信できませんでした。もう一度お試しください。",
    },
    footer: {
      role: "映像編集 / モーションデザイン",
      email: "メール",
      backToTop: "ページ上部へ戻る",
      rights: "All rights reserved.（全著作権所有）",
    },
    model: {
      eyebrow: "モデルプロフィール",
      name: "Giovani Oliveira (ジオバニ　オリベイラ)",
      measurements: "サイズ",
      details: "プロフィール",
      height: "身長",
      weight: "体重",
      chest: "胸囲",
      waist: "ウエスト",
      hips: "ヒップ",
      shoeSize: "靴のサイズ",
      shoeSizeValue: "28.0 cm",
      hair: "髪",
      eyes: "目",
      nationality: "国籍",
      nationalityValue: "英国／ポルトガル",
      location: "所在地",
      locationValue: "東京、日本",
      toBeUpdated: "更新予定",
      galleryEmpty: "写真は準備中です。",
      privatePageWarning:
        "このページは非公開です。ページを離れると、再度アクセスするにはリンクが必要になります。",
      backToPortfolio: "メインページに戻る",
      openImage: "画像を拡大",
      openVideo: "動画を再生",
      closeMedia: "メディアを閉じる",
      imageViewer: "画像ビューアー",
      videoViewer: "動画プレーヤー",
    },
    project: {
      notes: "プロジェクトノート",
      role: "役割",
      software: "ソフトウェア",
      client: "クライアント",
      close: "プロジェクトの詳細を閉じる",
      openDetails: "プロジェクトの詳細を開く",
      videoError:
        "動画を読み込めませんでした。時間をおいてもう一度お試しください。",
      additionalMedia: "追加メディア",
      previous: "前へ",
      next: "次へ",
      backToWork: "制作実績に戻る",
      placeholderStatus:
        "プレースホルダープロジェクト — Gioの作品に置き換えてください",
      notFoundEyebrow: "404 / 見つかりません",
      notFoundTitle: "このカットはありません。",
      notFoundBack: "制作実績に戻る",
      projectFilm: "プロジェクト映像",
      videoPreview: "映像プレビュー",
      thumbnail: "サムネイル",
      additionalMediaAlt: "追加メディア",
    },
    media: {
      placeholder: "メディアプレースホルダー",
      placeholderBadge: "プレースホルダー",
      openVideo: "動画を拡大",
    },
    projectRoles: { motion: "モーションデザイン", editing: "映像編集" },
    projectDescriptions: getDescriptions("jp"),
    projectTitles: {
      "project-01": "Spotify Portugal",
      "project-02": "luso日本語 Launch SAAS",
      "project-03": "一度起きたことのすべて",
      "project-04": "日本大使館Vlog",
      "project-05": "luso日本語 SAAS - マンガで学ぶ日本語",
    },
    notFound: {
      title: "404 ページが見つかりません",
      body: "ルーターにページを追加しましたか？",
    },
  },
};

export type Translation = (typeof translations)["en"];

type LanguageContextValue = {
  language: Language;
  setLanguage: (language: Language) => void;
  t: Translation;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);
const LANGUAGE_STORAGE_KEY = "gio-portfolio-language";

function isLanguage(value: string | null): value is Language {
  return value === "en" || value === "pt" || value === "jp";
}

function getBrowserLanguage(): Language {
  const browserLanguages = window.navigator.languages?.length
    ? window.navigator.languages
    : [window.navigator.language];

  for (const browserLanguage of browserLanguages) {
    const language = browserLanguage.toLowerCase().split("-")[0];
    if (language === "pt") return "pt";
    if (language === "ja") return "jp";
    if (language === "en") return "en";
  }

  return "en";
}

function getInitialLanguage(): Language {
  if (typeof window === "undefined") return "en";
  const savedLanguage = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
  return isLanguage(savedLanguage) ? savedLanguage : getBrowserLanguage();
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(getInitialLanguage);

  useEffect(() => {
    window.localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
    document.documentElement.lang =
      languageOptions.find((option) => option.code === language)?.htmlLang ??
      "en";
  }, [language]);

  return createElement(
    LanguageContext.Provider,
    { value: { language, setLanguage, t: translations[language] } },
    children,
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context)
    throw new Error("useLanguage must be used inside LanguageProvider");
  return context;
}
