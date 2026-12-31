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
  /** Optional call to action shown in the project dialog. */
  link?: { href: string; label: Localized; external?: boolean };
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
    slug: "project-25",
    title: {
      en: "The Luso Nihongo platform",
      pt: "Plataforma do Luso日本語",
      jp: "Luso Nihongo のプラットフォーム",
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
    rank: 2,
    status: "featured",
    series: "luso",
  },
  {
    slug: "project-02",
    title: {
      en: "Course launch video",
      pt: "Vídeo de lançamento do curso",
      jp: "コースローンチ映像",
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
      en: "Dynamic intro",
      pt: "Introdução dinâmica",
      jp: "ダイナミックなイントロ",
    },
    category: "MOTION DESIGN",
    description: {
      en: "A fast paced intro in the style of Shadow, the Brazilian motion design channel. It is here to show I can also cut an opening that grabs attention, not only the clean, quiet Apple register.",
      pt: "Uma introdução rápida no estilo do Shadow, o canal brasileiro de motion design. Existe para mostrar que também faço aberturas que prendem a atenção, e não só o registo limpo e calmo da Apple.",
      jp: "ブラジルのモーションデザインチャンネル、Shadowのスタイルで作った高速なイントロ。Apple系の静かで整理された表現だけでなく、目を引くオープニングも作れることを示すための映像です。",
    },
    videoUrl: media("project-06.mp4"),
    loopUrl: media("loops/project-06.mp4"),
    thumbnail: media("posters/project-06.jpg"),
    aspectRatio: "4/3",
    duration: "0:13",
    software: ["After Effects", "Premiere Pro"],
    rank: 4,
    status: "featured",
  },
  {
    slug: "project-07",
    title: {
      en: "Last days in the UK",
      pt: "Últimos dias no Reino Unido",
      jp: "イギリス最後の日々",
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
      en: "The first episode of the series where I start speaking Japanese out of nowhere with Japanese people and film the reaction. Here, an older man did not believe I could speak it. Heavy on effects and memes.",
      pt: "O primeiro episódio da série em que falo japonês do nada com japoneses e filmo a reação. Aqui, um senhor mais velho não acreditou que eu falava japonês. Edição cheia de efeitos e memes.",
      jp: "日本人に突然日本語で話しかけ、その反応を撮るシリーズの第1回。この回は、年配の男性が私が日本語を話せるとは信じてくれませんでした。エフェクトとミーム多めの編集です。",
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
      en: "Angolano Explica: proverbs",
      pt: "Angolano Explica: provérbios",
      jp: "Angolano Explica: ことわざ",
    },
    category: "MOTION DESIGN",
    description: {
      en: "A stronger expression than usual, and hard to translate literally. The motion takes over halfway with a shape morph, holding attention while the explanation moves.",
      pt: "Uma expressão mais forte do que o costume e difícil de traduzir à letra. O motion entra a meio com um shape morph para segurar a atenção enquanto a explicação avança.",
      jp: "いつもより強い表現で、直訳しにくい言い回し。途中でシェイプモーフのモーションが入り、説明が進む間も注意を引きつけます。",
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
      en: "Kuchisabishii, a Japanese word Portuguese does not have: eating without hunger, just because the mouth is bored. The episode explains the word and what it says about the language.",
      pt: "Kuchisabishii, uma palavra japonesa que o português não tem: comer sem fome, só porque a boca está aborrecida. O episódio explica a palavra e o que ela diz sobre a língua.",
      jp: "口寂しい。ポルトガル語にはない日本語で、空腹ではないのに口が寂しくて食べてしまうこと。言葉の意味と、それが日本語について何を語るかを説明します。",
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
      en: "Angolano Explica: tipo/essa vibe",
      pt: "Angolano Explica: tipo/essa vibe",
      jp: "Angolano Explica: って感じ",
    },
    category: "MOTION DESIGN",
    description: {
      en: "An expression that fits almost anything and changes meaning with the tone. A 3D camera moves through the composition to keep retention while the explanation runs.",
      pt: "Uma expressão que serve para quase tudo e muda de sentido com o tom. Uma câmara 3D atravessa a composição para manter a retenção enquanto a explicação corre.",
      jp: "「って感じ」。ほとんど何にでも使えて、口調で意味が変わる表現。説明が続く間も見続けてもらえるよう、3Dカメラが画面を横切ります。",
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
      en: "Lunch at a Michelin starred restaurant with a Japanese friend. A looser edit, with memes, reactions and references running through it, instead of the tight rhythm of the rest of the archive.",
      pt: "Um almoço num restaurante com estrela Michelin, com um amigo japonês. Edição mais solta, com memes, reações e referências pelo meio, em vez do ritmo apertado do resto do arquivo.",
      jp: "日本人の友人と行ったミシュラン一つ星の店での昼食。他の映像のような速いテンポではなく、ミームやリアクション、小ネタを挟んだゆるい編集です。",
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
      en: "An Instagram trend: my clips placed inside Google Maps screenshots of the places. A way to show pieces of Japan without making a vlog.",
      pt: "Uma trend do Instagram: os meus vídeos metidos dentro das capturas do Google Maps dos lugares. Uma forma de mostrar pedaços do Japão sem fazer um vlog.",
      jp: "Instagramのトレンドに乗せた一本。場所のGoogleマップのスクリーンショットの中に、自分の映像を入れ込んでいます。vlogにせずに日本の一部を見せる方法です。",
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
      en: "The Art of Focus",
      pt: "A arte do foco",
      jp: "The Art of Focus",
    },
    category: "VIDEO EDITING",
    description: {
      en: "A review of Dan Koe's book with a cinematic treatment. I say what I liked and what I did not, but through storytelling and from my own perspective, not as a list of points.",
      pt: "Uma review do livro do Dan Koe com tratamento cinematográfico. Digo o que gostei e o que não gostei, mas por storytelling e com a minha perspectiva à frente, em vez de uma lista de pontos.",
      jp: "Dan Koeの著書のレビューを、映画的な処理で。良かった点とそうでなかった点を、箇条書きではなく、ストーリーテリングと自分の視点で語ります。",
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
      en: "10 years of Japanese",
      pt: "10 anos de japonês",
      jp: "日本語10年",
    },
    category: "VIDEO EDITING",
    description: {
      en: "Ten years of studying Japanese, condensed. What I learned, what I would do differently and what I would tell someone starting today.",
      pt: "Dez anos a estudar japonês, resumidos. O que aprendi, o que teria feito de outra maneira e o que diria a quem está a começar hoje.",
      jp: "日本語を学んだ10年をまとめた一本。学んだこと、違うやり方をすればよかったこと、そして今日から始める人に伝えたいこと。",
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
      en: "The launch of Japonês Descomplicado, a PDF that teaches the essentials of Japanese in a simple way, written for Portuguese speakers. The video introduces the book and opens the door to the full course.",
      pt: "O lançamento do Japonês Descomplicado, um PDF que ensina o essencial do japonês de forma simples, pensado para lusófonos. O vídeo apresenta o livro e abre a porta ao curso completo.",
      jp: "ポルトガル語話者向けに、日本語の基本をわかりやすくまとめたPDF教材「Japonês Descomplicado」のローンチ映像。本を紹介し、本編コースへつなげます。",
    },
    videoUrl: media("project-18.mp4"),
    loopUrl: media("loops/project-18.mp4"),
    thumbnail: media("posters/project-18.jpg"),
    aspectRatio: "9/16",
    duration: "1:33",
    software: ["Premiere Pro", "After Effects"],
    status: "hidden",
    link: {
      href: "/descomplicado",
      label: {
        en: "Get the free PDF",
        pt: "Receber o PDF gratuito",
        jp: "無料PDFを受け取る",
      },
    },
  },
  {
    slug: "project-19",
    title: {
      en: "Podcast",
      pt: "Podcast",
      jp: "ポッドキャスト",
    },
    category: "VIDEO EDITING",
    description: {
      en: "A clip from a podcast I was on, with motion design on the question that opens it. The question was simple: which social networks did I use first.",
      pt: "Um corte de um podcast em que participo, com motion design na pergunta que abre o vídeo. A pergunta era simples: quais foram as primeiras redes sociais que usei.",
      jp: "出演したポッドキャストの切り抜き。冒頭の質問にはモーションデザインを付けています。質問は「最初に使ったSNSは何か」というシンプルなものでした。",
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
      en: "A montage cut to the beat from a trip to Japan. Match cuts stitch the shots together, with chromatic aberration, glow and halation for a filmic bloom.",
      pt: "Uma montagem ao ritmo da música sobre uma viagem ao Japão. Match cuts a ligar planos, com aberração cromática, glow e halation a dar o brilho de película.",
      jp: "日本旅行の映像を音楽のビートに合わせて編集。ショットをつなぐマッチカットに、色収差、グロー、ハレーションでフィルムのような滲みを加えています。",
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
      en: "A conversation with a Japanese woman who does not want to marry a Japanese man. One of the best performing videos on my channels, because it shows an opinion about Japan that is rarely heard. We spent the rest of it on why.",
      pt: "Uma conversa com uma japonesa que não quer casar com japoneses. Um dos vídeos com mais alcance nas redes, porque mostra uma opinião sobre o Japão que quase nunca se ouve. Ficámos a falar do porquê.",
      jp: "日本人と結婚したくないという日本人女性との対談。日本のイメージと違う意見が聞けるという理由で、SNSで最も伸びた動画のひとつです。なぜそう思うのかを話しました。",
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
    rank: 5,
    status: "featured",
    series: "luso",
  },
  {
    slug: "project-27",
    title: {
      en: "The difficulty of learning Japanese",
      pt: "A dificuldade de aprender japonês",
      jp: "日本語を学ぶ難しさ",
    },
    client: "luso日本語",
    category: "MOTION DESIGN",
    description: {
      en: "A hook test for Japonês Expresso. The hook is how hard Japanese is because of the three alphabets, and the answer is the platform: everything laid out so you never have to think about the next step.",
      pt: "Um teste de hook para o Japonês Expresso. O gancho é a dificuldade de aprender japonês por causa dos três alfabetos, e a resposta é a plataforma: tudo organizado para não teres de pensar no passo seguinte.",
      jp: "「Japonês Expresso」のフック検証。3つの文字体系があるから日本語は難しいという導入に対して、次に何をすればいいか考えなくていいように全部を整理したプラットフォームを提示します。",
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

// Motion design always sits on top of the archive, video editing below it.
const categoryOrder: Record<Project["category"], number> = {
  "MOTION DESIGN": 0,
  "VIDEO EDITING": 1,
};

export const archiveProjects = projects
  .filter((p) => p.status !== "hidden")
  .sort((a, b) => categoryOrder[a.category] - categoryOrder[b.category]);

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
