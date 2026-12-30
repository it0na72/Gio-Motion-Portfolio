// Portfolio data. Every text field carries the three site languages (en / pt / jp).
// "status" controls where a project appears: "featured" on the homepage,
// "archive" only in /work, "hidden" nowhere (the file stays on disk).
// Grid tiles use the short loop in media/loops; the full film only loads in the dialog.

export type Language = "en" | "pt" | "jp";

export type Localized = Record<Language, string>;

export type ProjectStatus = "featured" | "archive" | "hidden";

export type Project = {
  slug: string;
  title: Localized;
  client?: string;
  category: "MOTION DESIGN" | "VIDEO EDITING";
  description: Localized;
  videoUrl: string;
  loopUrl: string;
  thumbnail: string;
  aspectRatio: string;
  duration: string;
  software: string[];
  status: ProjectStatus;
  series?: string;
  /** Lower comes first on the homepage. Only used for featured projects. */
  rank?: number;
};

export type Series = {
  slug: string;
  title: Localized;
  description: Localized;
  category: "MOTION DESIGN" | "VIDEO EDITING";
  poster: string;
  loopUrl: string;
  aspectRatio: string;
};

const base = import.meta.env.BASE_URL;
const media = (path: string) => `${base}media/${path}`;

export const series: Series[] = [
  {
    slug: "angolano",
    title: {
      en: "Angolano Explica",
      pt: "Angolano Explica",
      jp: "Angolano Explica",
    },
    description: {
      en: "A series that explains Japanese words and expressions in Portuguese, one at a time, with room for the viewer to answer. Every episode keeps the same structure so it can ship weekly.",
      pt: "Uma série que explica palavras e expressões japonesas em português, uma de cada vez, com espaço para quem vê responder. Todos os episódios mantêm a mesma estrutura, para sair todas as semanas.",
      jp: "日本語の単語や表現をポルトガル語で解説するシリーズ。1本につき1つ、視聴者が答える余白も用意しています。毎回同じ構成で、週次で出せるようにしています。",
    },
    category: "MOTION DESIGN",
    poster: media("posters/project-10.jpg"),
    loopUrl: media("loops/project-10.mp4"),
    aspectRatio: "9/16",
  },
  {
    slug: "luso",
    title: {
      en: "luso日本語",
      pt: "luso日本語",
      jp: "luso日本語",
    },
    description: {
      en: "Product films and manga lessons for a Japanese course built for Portuguese speakers. One visual system across launches, lessons and social.",
      pt: "Filmes de produto e aulas de manga para um curso de japonês feito para falantes de português. Um sistema visual para lançamentos, aulas e redes.",
      jp: "ポルトガル語話者のための日本語コースの、プロダクト映像とマンガレッスン。ローンチ・授業・SNSをひとつのビジュアルシステムで統一しています。",
    },
    category: "MOTION DESIGN",
    poster: media("posters/project-25.jpg"),
    loopUrl: media("loops/project-25.mp4"),
    aspectRatio: "1/1",
  },
  {
    slug: "conversas",
    title: {
      en: "Conversas",
      pt: "Conversas",
      jp: "対談",
    },
    description: {
      en: "Two-person conversations cut for vertical, with Japanese and Portuguese subtitles running at the same time.",
      pt: "Conversas a dois cortadas para vertical, com legendas em japonês e português a correr ao mesmo tempo.",
      jp: "2人の対談を縦型に編集。日本語とポルトガル語の字幕を同時に出しています。",
    },
    category: "VIDEO EDITING",
    poster: media("posters/project-24.jpg"),
    loopUrl: media("loops/project-24.mp4"),
    aspectRatio: "9/16",
  },
];

export const projects: Project[] = [
  {
    slug: "project-01",
    title: {
      en: "Listening Party",
      pt: "Listening Party",
      jp: "リスニングパーティー",
  },
    client: "Spotify Portugal",
    category: "MOTION DESIGN",
    description: {
      en: "A product idea for Spotify: what if you could listen to music with someone, no matter where they are? The film shows listening parties, where friends open a room, add songs together and hear the same track at the same moment, like a private radio station.",
      pt: "Uma ideia de produto para o Spotify: e se pudesses ouvir música com alguém, esteja onde estiver? O filme mostra as listening parties, onde os amigos abrem uma sala, juntam músicas e ouvem a mesma faixa no mesmo instante, como uma rádio privada.",
      jp: "Spotifyのプロダクトアイデア。離れていても、誰かと一緒に音楽を聴けたらどうか。友達がルームを開き、曲を出し合い、同じ瞬間に同じ曲を再生するリスニングパーティーを映像にしました。身内だけのラジオのような体験です。",
    },
    videoUrl: media("project-01.mp4"),
    loopUrl: media("loops/project-01.mp4"),
    thumbnail: media("posters/project-01.jpg"),
    aspectRatio: "16/9",
    duration: "0:20",
    software: ["After Effects", "Premiere Pro"],
    rank: 1,
    status: "featured",
  },
  {
    slug: "project-02",
    title: {
      en: "Course launch film",
      pt: "Filme de lançamento do curso",
      jp: "コースローンチフィルム",
  },
    client: "luso日本語",
    category: "MOTION DESIGN",
    description: {
      en: "Launch video for luso日本語. It starts with the wordmark, goes through lesson setup and the course screens, and ends on the site address. White, black and red, nothing else.",
      pt: "Vídeo de lançamento do luso日本語. Começa no logótipo, passa pela criação das aulas e pelos ecrãs do curso, e termina no endereço do site. Branco, preto e vermelho, mais nada.",
      jp: "luso日本語のローンチ動画。ロゴから始まり、レッスン設定とコース画面を見せて、サイトのアドレスで締めます。白・黒・赤の3色だけです。",
    },
    videoUrl: media("project-02.mp4"),
    loopUrl: media("loops/project-02.mp4"),
    thumbnail: media("posters/project-02.jpg"),
    aspectRatio: "4/3",
    duration: "0:29",
    software: ["After Effects", "Premiere Pro"],
    rank: 3,
    status: "featured",
    series: "luso",
  },
  {
    slug: "project-03",
    title: {
      en: "Everything that happens once",
      pt: "Tudo o que acontece uma vez",
      jp: "一度きりのこと",
    },
    category: "MOTION DESIGN",
    description: {
      en: "A personal piece about letting go of a childhood goal and ending up teaching Japanese instead. Made during a hard stretch, it mixes text, real footage and a letter to explain the change of direction.",
      pt: "Uma peça pessoal sobre desistir de um objetivo de infância e acabar a ensinar japonês. Feita num período difícil, junta texto, imagens reais e uma carta para contar a mudança de rumo.",
      jp: "子どもの頃からの目標を手放し、日本語を教えることになった経緯を綴った個人的な映像。難しい時期に作り、テキスト、実写、手紙を重ねて、進路が変わったことを伝えます。",
    },
    videoUrl: media("project-03.mp4"),
    loopUrl: media("loops/project-03.mp4"),
    thumbnail: media("posters/project-03.jpg"),
    aspectRatio: "4/3",
    duration: "1:45",
    software: ["After Effects", "Premiere Pro"],
    status: "archive",
  },
  {
    slug: "project-04",
    title: {
      en: "Japan Embassy vlog",
      pt: "Vlog da Embaixada do Japão",
      jp: "日本大使館ヴログ",
    },
    category: "VIDEO EDITING",
    description: {
      en: "A vlog walking through Japan, talking to camera outdoors and indoors. Yellow subtitles, varied framing and a big zoom transition keep it quick.",
      pt: "Um vlog a andar pelo Japão, a falar para a câmara no exterior e no interior. Legendas amarelas, enquadramentos variados e uma grande transição de zoom mantêm o ritmo.",
      jp: "日本を歩きながら、屋外と屋内でカメラに向かって話すVlog。黄色い字幕、いろいろな構図、大きなズームトランジションでテンポよく見せています。",
    },
    videoUrl: media("project-04.mp4"),
    loopUrl: media("loops/project-04.mp4"),
    thumbnail: media("posters/project-04.jpg"),
    aspectRatio: "16/9",
    duration: "0:49",
    software: ["Premiere Pro"],
    status: "hidden",
  },
  {
    slug: "project-05",
    title: {
      en: "Japanese with Manga",
      pt: "Japonês com Manga",
      jp: "マンガで日本語",
    },
    client: "luso日本語",
    category: "MOTION DESIGN",
    description: {
      en: "An intro to learning Japanese through manga. Chat bubbles, short clips of the teachers and soft pink cards keep it friendly and easy to follow.",
      pt: "Uma introdução ao japonês através do manga. Balões de chat, clips curtos dos professores e cartões rosa suaves tornam tudo simpático e fácil de seguir.",
      jp: "マンガで日本語を学ぶことの紹介動画。チャット風の吹き出し、先生たちの短いクリップ、やさしいピンクのカードで親しみやすくしています。",
    },
    videoUrl: media("project-05.mp4"),
    loopUrl: media("loops/project-05.mp4"),
    thumbnail: media("posters/project-05.jpg"),
    aspectRatio: "16/9",
    duration: "0:11",
    software: ["After Effects", "Premiere Pro"],
    status: "archive",
    series: "luso",
  },
  {
    slug: "project-06",
    title: {
      en: "Passar horas na frente",
      pt: "Passar horas na frente",
      jp: "画面の前で過ごす時間",
  },
    category: "MOTION DESIGN",
    description: {
      en: "Big rough Portuguese phrases on grainy paper-style cards, then a quick outdoor shot. Loud words, fast cuts, and a texture that looks printed rather than rendered.",
      pt: "Frases grandes em português em cartões granulados, estilo papel, e depois um plano rápido no exterior. Palavras grandes, cortes rápidos e uma textura que parece impressa.",
      jp: "ざらついた紙のようなカードに大きなポルトガル語のフレーズ、そのあと屋外の短いカット。大きな言葉と速いカット割り、印刷物のような質感です。",
    },
    videoUrl: media("project-06.mp4"),
    loopUrl: media("loops/project-06.mp4"),
    thumbnail: media("posters/project-06.jpg"),
    aspectRatio: "4/3",
    duration: "0:13",
    software: ["After Effects", "Premiere Pro"],
    rank: 5,
    status: "featured",
  },
  {
    slug: "project-07",
    title: {
      en: "Suécia",
      pt: "Suécia",
      jp: "スウェーデン",
    },
    category: "VIDEO EDITING",
    description: {
      en: "An edit of the last memories in the UK before the move to Japan. Trips, good days and the bad ones too, cut to the music, with a title card opening and closing the piece.",
      pt: "Um edit das últimas memórias no Reino Unido antes da mudança para o Japão. Viagens, dias bons e dias maus também, montados ao ritmo da música, com um cartão de título a abrir e a fechar.",
      jp: "日本に移る前、イギリスでの最後の記憶をまとめた編集。旅、いい日、そしてそうでない日も。音楽に合わせて構成し、タイトルカードで始まり、終わります。",
    },
    videoUrl: media("project-07.mp4"),
    loopUrl: media("loops/project-07.mp4"),
    thumbnail: media("posters/project-07.jpg"),
    aspectRatio: "16/9",
    duration: "0:38",
    software: ["After Effects", "Premiere Pro"],
    status: "archive",
  },
  {
    slug: "project-08",
    title: {
      en: "Conversas: episode 1",
      pt: "Conversas: episódio 1",
      jp: "対談：第1回",
    },
    category: "VIDEO EDITING",
    description: {
      en: "A vertical conversation with two speakers in stacked windows. Japanese and Portuguese subtitles sit on top so you can follow both sides.",
      pt: "Uma conversa vertical com duas pessoas em janelas empilhadas. Legendas em japonês e português por cima, para acompanhar os dois lados.",
      jp: "2人が上下に並んだ縦型の会話動画。日本語とポルトガル語の字幕を重ねて、両方の話が追えるようにしています。",
    },
    videoUrl: media("project-08.mp4"),
    loopUrl: media("loops/project-08.mp4"),
    thumbnail: media("posters/project-08.jpg"),
    aspectRatio: "9/16",
    duration: "1:14",
    software: ["Premiere Pro", "After Effects"],
    status: "archive",
    series: "conversas",
  },
  {
    slug: "project-09",
    title: {
      en: "Angolano Explica: isshoukenmei",
      pt: "Angolano Explica: isshoukenmei",
      jp: "Angolano Explica: 一生懸命",
    },
    category: "MOTION DESIGN",
    description: {
      en: "One Japanese word per episode: the term, its reading, the Portuguese meaning, then examples. Warm gradients and a fixed layout make it repeatable every week.",
      pt: "Uma palavra japonesa por episódio: o termo, a leitura, o significado em português e exemplos. Gradientes quentes e um layout fixo tornam o formato repetível todas as semanas.",
      jp: "1本につき日本語1語。単語、読み方、ポルトガル語の意味、例文の順に見せます。暖かいグラデーションと固定レイアウトで毎週作り続けられます。",
    },
    videoUrl: media("project-09.mp4"),
    loopUrl: media("loops/project-09.mp4"),
    thumbnail: media("posters/project-09.jpg"),
    aspectRatio: "9/16",
    duration: "0:35",
    software: ["After Effects", "Premiere Pro"],
    status: "archive",
    series: "angolano",
  },
  {
    slug: "project-10",
    title: {
      en: "Angolano Explica: a proverb",
      pt: "Angolano Explica: tem um provérbio",
      jp: "Angolano Explica: ことわざ",
    },
    category: "MOTION DESIGN",
    description: {
      en: "The series title card, the presenter in a round crop, then the phrase broken down. The three flags sit in the corner so the audience knows exactly who is talking to whom.",
      pt: "O cartão de abertura da série, o apresentador num recorte redondo e depois a frase decomposta. As três bandeiras ficam no canto, para se perceber para quem se está a falar.",
      jp: "シリーズのタイトルカード、丸く切り抜いたプレゼンター、そしてフレーズの分解。3つの国旗を隅に置いて、誰に向けた番組かが一目で分かります。",
    },
    videoUrl: media("project-10.mp4"),
    loopUrl: media("loops/project-10.mp4"),
    thumbnail: media("posters/project-10.jpg"),
    aspectRatio: "9/16",
    duration: "0:29",
    software: ["After Effects", "Premiere Pro"],
    status: "archive",
    series: "angolano",
  },
  {
    slug: "project-11",
    title: {
      en: "Angolano Explica: 4am",
      pt: "Angolano Explica: eu às 4 da manhã",
      jp: "Angolano Explica: 朝4時の私",
    },
    category: "MOTION DESIGN",
    description: {
      en: "A short, punchy episode built on one joke: what I look like at four in the morning. The number does the work, the rest is timing.",
      pt: "Um episódio curto e directo construído sobre uma piada: como fico às quatro da manhã. O número faz o trabalho, o resto é tempo.",
      jp: "「朝4時の自分」という1つのネタで作った短い回。数字が主役で、あとはタイミングだけです。",
    },
    videoUrl: media("project-11.mp4"),
    loopUrl: media("loops/project-11.mp4"),
    thumbnail: media("posters/project-11.jpg"),
    aspectRatio: "9/16",
    duration: "0:29",
    software: ["After Effects", "Premiere Pro"],
    status: "archive",
    series: "angolano",
  },
  {
    slug: "project-12",
    title: {
      en: "Angolano Explica: kidney stones",
      pt: "Angolano Explica: pedras nos rins",
      jp: "Angolano Explica: 尿路結石",
    },
    category: "MOTION DESIGN",
    description: {
      en: "The medical one. Japanese and Portuguese cards introduce 尿路結石, then the presenter explains it to camera. Cool blue backgrounds keep the tone clinical without going cold.",
      pt: "O episódio médico. Cartões em japonês e português apresentam 尿路結石, e depois o apresentador explica à câmara. Fundos azuis frios mantêm o tom clínico sem ficar gelado.",
      jp: "医療回。日本語とポルトガル語のカードで「尿路結石」を紹介し、そのあとプレゼンターがカメラに向かって説明します。青の背景で、硬くなりすぎない臨床的なトーンにしています。",
    },
    videoUrl: media("project-12.mp4"),
    loopUrl: media("loops/project-12.mp4"),
    thumbnail: media("posters/project-12.jpg"),
    aspectRatio: "9/16",
    duration: "1:24",
    software: ["After Effects", "Premiere Pro"],
    status: "archive",
    series: "angolano",
  },
  {
    slug: "project-13",
    title: {
      en: "Angolano Explica: second phrase",
      pt: "Angolano Explica: segunda frase",
      jp: "Angolano Explica: 2つ目のフレーズ",
    },
    category: "MOTION DESIGN",
    description: {
      en: "A phrase card, a manga still and a quick cut back to the presenter. Big Portuguese labels do the explaining; the Japanese stays visible the whole time.",
      pt: "Um cartão de frase, uma imagem de manga e um corte rápido para o apresentador. As etiquetas grandes em português explicam; o japonês nunca sai do ecrã.",
      jp: "フレーズカード、マンガの1コマ、そしてプレゼンターへ戻る速いカット。大きなポルトガル語のラベルが説明し、日本語はずっと画面に残ります。",
    },
    videoUrl: media("project-13.mp4"),
    loopUrl: media("loops/project-13.mp4"),
    thumbnail: media("posters/project-13.jpg"),
    aspectRatio: "9/16",
    duration: "0:43",
    software: ["After Effects", "Premiere Pro"],
    status: "archive",
    series: "angolano",
  },
  {
    slug: "project-14",
    title: {
      en: "Conversa à mesa",
      pt: "Conversa à mesa",
      jp: "テーブル越しの会話",
    },
    category: "VIDEO EDITING",
    description: {
      en: "A relaxed close-up conversation cut between a few warm-lit shots. Portuguese subtitles, crop changes and small reaction moments keep it moving.",
      pt: "Uma conversa descontraída em grande plano, cortada entre vários planos com luz quente. Legendas em português, mudanças de enquadramento e pequenos momentos de reação mantêm o ritmo.",
      jp: "暖かい光の中、何カットかをつないだリラックスした近距離の会話。ポルトガル語の字幕、クロップの変化、小さなリアクションでテンポを保っています。",
    },
    videoUrl: media("project-14.mp4"),
    loopUrl: media("loops/project-14.mp4"),
    thumbnail: media("posters/project-14.jpg"),
    aspectRatio: "16/9",
    duration: "1:26",
    software: ["Premiere Pro"],
    status: "archive",
  },
  {
    slug: "project-15",
    title: {
      en: "Place list",
      pt: "Lista de locais",
      jp: "場所リスト",
    },
    category: "VIDEO EDITING",
    description: {
      en: "A vertical screen recording of a map and place listings, matching names with photos and detail cards. The camera stays close to the phone as the map moves between stops.",
      pt: "Uma gravação de ecrã vertical de um mapa e lista de locais, com nomes, fotos e cartões de detalhes. A câmara fica perto do telemóvel enquanto o mapa passa de paragem em paragem.",
      jp: "地図と場所リストの縦型画面収録。場所の名前に写真や詳細カードを合わせています。地図が各スポットに移るあいだ、スマホ画面に寄ったまま見せます。",
    },
    videoUrl: media("project-15.mp4"),
    loopUrl: media("loops/project-15.mp4"),
    thumbnail: media("posters/project-15.jpg"),
    aspectRatio: "720/1562",
    duration: "0:34",
    software: ["Premiere Pro"],
    status: "hidden",
  },
  {
    slug: "project-16",
    title: {
      en: "Worth reading?",
      pt: "Vale a pena ler?",
      jp: "読む価値はある？",
    },
    category: "VIDEO EDITING",
    description: {
      en: "A personal vertical montage: a book and a puzzle cube, then streets, food and footage in Japan. Short captions and quick cuts carry it from small details to wider travel moments.",
      pt: "Uma montagem vertical pessoal: um livro e um cubo mágico, depois ruas, comida e imagens no Japão. Legendas curtas e cortes rápidos levam dos pequenos detalhes aos momentos de viagem.",
      jp: "本とパズルキューブから、日本の街並み、食べ物、映像へとつなぐ個人的な縦型モンタージュ。短いキャプションと速いカットで、小さなディテールから旅の瞬間へ広がります。",
    },
    videoUrl: media("project-16.mp4"),
    loopUrl: media("loops/project-16.mp4"),
    thumbnail: media("posters/project-16.jpg"),
    aspectRatio: "9/16",
    duration: "2:33",
    software: ["Premiere Pro", "After Effects"],
    status: "archive",
  },
  {
    slug: "project-17",
    title: {
      en: "BÃ 10 ANOS",
      pt: "BÃ 10 ANOS",
      jp: "BÃ 10周年",
    },
    category: "VIDEO EDITING",
    description: {
      en: "A city piece for a ten-year anniversary. Big type over street footage, cut fast enough that the words land before the next shot arrives.",
      pt: "Uma peça de cidade para um décimo aniversário. Tipografia grande sobre imagens de rua, cortada depressa o suficiente para as palavras chegarem antes do plano seguinte.",
      jp: "10周年のための街の映像。街の映像に大きなタイポを重ね、次のカットが来る前に言葉が届くテンポで切っています。",
    },
    videoUrl: media("project-17.mp4"),
    loopUrl: media("loops/project-17.mp4"),
    thumbnail: media("posters/project-17.jpg"),
    aspectRatio: "9/16",
    duration: "1:10",
    software: ["Premiere Pro", "After Effects"],
    status: "archive",
  },
  {
    slug: "project-18",
    title: {
      en: "Lesson notes",
      pt: "Notas da aula",
      jp: "レッスンノート",
    },
    category: "VIDEO EDITING",
    description: {
      en: "A vertical lesson reel with the presenter in the corner and the Japanese text taking most of the frame. Useful as a study clip, dense as a poster.",
      pt: "Um reel vertical de aula, com o apresentador no canto e o texto japonês a ocupar quase todo o ecrã. Útil como clip de estudo, denso como cartaz.",
      jp: "隅にプレゼンター、画面のほとんどを日本語のテキストが占める縦型のレッスン動画。学習用のクリップとしては有用ですが、ポスターとしては情報量が多めです。",
    },
    videoUrl: media("project-18.mp4"),
    loopUrl: media("loops/project-18.mp4"),
    thumbnail: media("posters/project-18.jpg"),
    aspectRatio: "9/16",
    duration: "1:33",
    software: ["Premiere Pro", "After Effects"],
    status: "hidden",
  },
  {
    slug: "project-19",
    title: {
      en: "First video with Marcy",
      pt: "Primeiro vídeo com o Marcy",
      jp: "Marcyとの初めての動画",
    },
    category: "VIDEO EDITING",
    description: {
      en: "A bright pink, social-style video about favourite YouTubers. Two-person clips, creator tiles, big text cards and a like counter that never quite behaves.",
      pt: "Um vídeo cor-de-rosa vivo, ao estilo das redes, sobre youtubers favoritos. Clips a dois, cartões de criadores, texto grande e um contador de likes que nunca se porta bem.",
      jp: "好きなYouTuberについての、鮮やかなピンクのSNS風動画。2人のクリップ、クリエイターのタイル、大きなテキストカード、そして言うことを聞かないいいねカウンター。",
    },
    videoUrl: media("project-19.mp4"),
    loopUrl: media("loops/project-19.mp4"),
    thumbnail: media("posters/project-19.jpg"),
    aspectRatio: "9/16",
    duration: "1:30",
    software: ["After Effects", "Premiere Pro"],
    status: "archive",
    series: "conversas",
  },
  {
    slug: "project-20",
    title: {
      en: "Japanese restaurants in Tokyo",
      pt: "Restaurantes japoneses em Tóquio",
      jp: "東京の日本食レストラン",
    },
    category: "VIDEO EDITING",
    description: {
      en: "A night vlog shot close to the camera in low light, with bright Portuguese captions about food and daily life. The captions are doing the heavy lifting against a dark image.",
      pt: "Um vlog noturno filmado perto da câmara com pouca luz, com legendas brilhantes em português sobre comida e o dia a dia. As legendas seguram a imagem escura.",
      jp: "暗い場所でカメラに近づいて撮ったナイトVlog。日本での食事や日常について、明るいポルトガル語のキャプションを入れています。暗い映像を文字が支えています。",
    },
    videoUrl: media("project-20.mp4"),
    loopUrl: media("loops/project-20.mp4"),
    thumbnail: media("posters/project-20.jpg"),
    aspectRatio: "9/16",
    duration: "0:27",
    software: ["Premiere Pro"],
    status: "archive",
  },
  {
    slug: "project-21",
    title: {
      en: "Japan, in cuts",
      pt: "Japão, em cortes",
      jp: "日本のカット",
    },
    category: "VIDEO EDITING",
    description: {
      en: "A fast montage of Japanese interiors, streets and food. A distorted title gives way to full-colour footage with short, punchy overlays.",
      pt: "Uma montagem rápida de interiores, ruas e comida do Japão. Um título distorcido dá lugar a imagens a cores com textos curtos e fortes.",
      jp: "日本の室内、街、食べ物を見せるテンポの速いモンタージュ。歪んだタイトルからフルカラーの映像に変わり、短くはっきりしたテキストを重ねます。",
    },
    videoUrl: media("project-21.mp4"),
    loopUrl: media("loops/project-21.mp4"),
    thumbnail: media("posters/project-21.jpg"),
    aspectRatio: "16/9",
    duration: "0:30",
    software: ["Premiere Pro", "After Effects"],
    status: "archive",
  },
  {
    slug: "project-22",
    title: {
      en: "Japanese with Manga: lesson 1",
      pt: "Japonês com Manga: aula 1",
      jp: "マンガで日本語：第1回",
    },
    category: "VIDEO EDITING",
    description: {
      en: "A manga lesson that opens on a colour title, then puts the presenter over black-and-white pages with timed Japanese and Portuguese captions.",
      pt: "Uma aula de manga que abre com um título a cores e depois coloca o apresentador sobre páginas a preto e branco, com legendas temporizadas em japonês e português.",
      jp: "カラフルなタイトルで始まり、白黒のマンガのページの上にプレゼンターを置いて、日本語とポルトガル語のキャプションをタイミングよく出します。",
    },
    videoUrl: media("project-22.mp4"),
    loopUrl: media("loops/project-22.mp4"),
    thumbnail: media("posters/project-22.jpg"),
    aspectRatio: "9/16",
    duration: "0:54",
    software: ["After Effects", "Premiere Pro"],
    status: "archive",
    series: "luso",
  },
  {
    slug: "project-23",
    title: {
      en: "Japanese with Manga: lesson 2",
      pt: "Japonês com Manga: aula 2",
      jp: "マンガで日本語：第2回",
    },
    category: "VIDEO EDITING",
    description: {
      en: "The longer lesson. The presenter sits beside changing black-and-white panels while Japanese phrases and Portuguese explanations land over the page, with highlights guiding the eye.",
      pt: "A aula mais longa. O apresentador fica ao lado de painéis a preto e branco que vão mudando, com frases em japonês e explicações em português por cima, e destaques a guiar o olhar.",
      jp: "長めのレッスン。白黒のコマが切り替わる横で話し、日本語のフレーズとポルトガル語の説明をページの上に出して、ハイライトで視線を誘導します。",
    },
    videoUrl: media("project-23.mp4"),
    loopUrl: media("loops/project-23.mp4"),
    thumbnail: media("posters/project-23.jpg"),
    aspectRatio: "9/16",
    duration: "1:35",
    software: ["After Effects", "Premiere Pro"],
    status: "archive",
    series: "luso",
  },
  {
    slug: "project-24",
    title: {
      en: "Conversas: episode 2",
      pt: "Conversas: episódio 2",
      jp: "対談：第2回",
    },
    category: "VIDEO EDITING",
    description: {
      en: "Two people in stacked portrait windows, with Japanese captions and Portuguese subtitles around them. The layout holds while the highlighted text changes.",
      pt: "Duas pessoas em janelas verticais empilhadas, com legendas em japonês e português à volta. O layout mantém-se enquanto o texto destacado muda.",
      jp: "縦長の窓に上下に並んで話す2人と、その周りの日本語キャプションとポルトガル語字幕。レイアウトは変えずに、ハイライトされる文字だけが変わります。",
    },
    videoUrl: media("project-24.mp4"),
    loopUrl: media("loops/project-24.mp4"),
    thumbnail: media("posters/project-24.jpg"),
    aspectRatio: "9/16",
    duration: "0:54",
    software: ["Premiere Pro", "After Effects"],
    status: "archive",
    series: "conversas",
  },
  {
    slug: "project-25",
    title: {
      en: "Japanese with Games",
      pt: "Japonês com Jogos",
      jp: "ゲームで日本語",
  },
    client: "luso日本語",
    category: "MOTION DESIGN",
    description: {
      en: "A 14 second ad for luso日本語. It opens on the free trial, shows how a lesson gets completed, walks through the course pathways and closes on the site as the call to action. Minimal and Apple inspired: keep it clean and let the product speak for itself.",
      pt: "Um anúncio de 14 segundos para o luso日本語. Arranca no teste gratuito, mostra como se conclui uma aula, percorre os vários caminhos do curso e fecha no site como chamada à ação. Minimalista e inspirado na Apple: manter limpo e deixar o produto falar por si.",
      jp: "luso日本語の14秒広告。無料トライアルから始まり、レッスンの完了のしかた、コースの複数のルートを見せ、最後はサイトへの誘導で終わります。Appleを意識したミニマルな構成で、余計なものを削ぎ落とし、プロダクトそのものに語らせます。",
    },
    videoUrl: media("project-25.m4v"),
    loopUrl: media("loops/project-25.mp4"),
    thumbnail: media("posters/project-25.jpg"),
    aspectRatio: "1/1",
    duration: "0:14",
    software: ["After Effects", "Premiere Pro"],
    rank: 4,
    status: "featured",
    series: "luso",
  },
  {
    slug: "project-26",
    title: {
      en: "Japanese with Manga: Bleach",
      pt: "Japonês com Manga: Bleach",
      jp: "マンガで日本語：BLEACH",
    },
    client: "luso日本語",
    category: "MOTION DESIGN",
    description: {
      en: "One page of Bleach, one line of dialogue, and the grammar behind it. The panel stays on screen while the presenter reads 明日、死んだ。 out loud and pulls the verb apart in Portuguese. The full lesson is one link away at the end.",
      pt: "Uma página de Bleach, uma fala, e a gramática por trás dela. O painel fica no ecrã enquanto o apresentador lê 明日、死んだ。 em voz alta e desmonta o verbo em português. A aula completa está a um link de distância no fim.",
      jp: "BLEACHの1ページ、ひとつのセリフ、そしてその文法。コマを映したまま「明日、死んだ。」を読み上げ、動詞の形をポルトガル語で分解します。最後に完全版の授業へのリンクがあります。",
    },
    videoUrl: media("project-26.mp4"),
    loopUrl: media("loops/project-26.mp4"),
    thumbnail: media("posters/project-26.jpg"),
    aspectRatio: "1/1",
    duration: "1:34",
    software: ["After Effects", "Premiere Pro"],
    rank: 2,
    status: "featured",
    series: "luso",
  },
  {
    slug: "project-27",
    title: {
      en: "Japonês Expresso: hook test",
      pt: "Japonês Expresso: teste de hook",
      jp: "日本語エクスプレス：フックテスト",
    },
    client: "luso日本語",
    category: "MOTION DESIGN",
    description: {
      en: "Twenty four seconds to stop a scroll. Meme cuts, a manga panel, then hard cuts into the product screens: the three alphabets, manga lessons, the check-in phrase, the community. Built as a hook test, not as a film.",
      pt: "Vinte e quatro segundos para parar o scroll. Cortes de meme, um painel de manga e cortes secos para os ecrãs do produto: os três alfabetos, aulas com manga, a frase do check-in, a comunidade. Feito como teste de hook, não como filme.",
      jp: "スクロールを止めるための24秒。ミームのカット、マンガのコマ、そして製品画面へのハードカット。3つの文字、マンガの授業、チェックインの一言、コミュニティ。映像作品ではなく、フックのテストとして作りました。",
    },
    videoUrl: media("project-27.mp4"),
    loopUrl: media("loops/project-27.mp4"),
    thumbnail: media("posters/project-27.jpg"),
    aspectRatio: "1/1",
    duration: "0:24",
    software: ["Premiere Pro", "After Effects"],
    status: "archive",
    series: "luso",
  },
];

export const featuredProjects = projects
  .filter((p) => p.status === "featured")
  .sort((a, b) => (a.rank ?? 99) - (b.rank ?? 99));

export const archiveProjects = projects.filter((p) => p.status !== "hidden");

export const visibleProjects = archiveProjects;

export function getSeries(slug?: string) {
  if (!slug) return undefined;
  return series.find((item) => item.slug === slug);
}

export function seriesEpisodes(slug: string) {
  return archiveProjects.filter((p) => p.series === slug);
}

export function localized(value: Localized, language: Language) {
  return value[language] ?? value.en;
}
