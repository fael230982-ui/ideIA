const http = require("http");
const fs = require("fs");
const path = require("path");

const root = __dirname;
const requestedPort = Number(process.env.PORT || 3001);
const openAiModel = process.env.OPENAI_MODEL || "gpt-5.2";

const bibleProviders = {
  abibliadigital: {
    baseUrl: "https://www.abibliadigital.com.br/api",
    versions: ["acf", "nvi", "ra"],
    bookCodes: {
      joao: "jo",
      john: "jo",
      juan: "jo",
      salmos: "sl",
      psalms: "sl",
      genesis: "gn",
      genese: "gn",
      mateus: "mt",
      matthew: "mt",
      mateo: "mt",
      marcos: "mc",
      mark: "mc",
      lucas: "lc",
      luke: "lc",
      romanoss: "rm",
      romanos: "rm",
      romans: "rm",
      exodo: "ex",
      exodus: "ex",
      levitico: "lv",
      leviticus: "lv",
      numeros: "nm",
      numbers: "nm",
      deuteronomio: "dt",
      deuteronomy: "dt",
      josue: "js",
      joshua: "js",
      juizes: "jz",
      judges: "jz",
      rute: "rt",
      ruth: "rt",
      "1samuel": "1sm",
      "2samuel": "2sm",
      "1reis": "1rs",
      "2reis": "2rs",
      "1kings": "1rs",
      "2kings": "2rs",
      "1cronicas": "1cr",
      "2cronicas": "2cr",
      "1chronicles": "1cr",
      "2chronicles": "2cr",
      esdras: "ed",
      ezra: "ed",
      neemias: "ne",
      nehemiah: "ne",
      ester: "et",
      esther: "et",
      jo: "jó",
      job: "jó",
      proverbios: "pv",
      proverbs: "pv",
      eclesiastes: "ec",
      ecclesiastes: "ec",
      cantares: "ct",
      songofsolomon: "ct",
      isaias: "is",
      isaiah: "is",
      jeremias: "jr",
      jeremiah: "jr",
      lamentacoes: "lm",
      lamentations: "lm",
      ezequiel: "ez",
      ezekiel: "ez",
      daniel: "dn",
      oseias: "os",
      hosea: "os",
      joel: "jl",
      amos: "am",
      obadias: "ob",
      obadiah: "ob",
      jonas: "jn",
      jonah: "jn",
      miqueias: "mq",
      micah: "mq",
      naum: "na",
      nahum: "na",
      habacuque: "hc",
      habakkuk: "hc",
      sofonias: "sf",
      zephaniah: "sf",
      ageu: "ag",
      haggai: "ag",
      zacarias: "zc",
      zechariah: "zc",
      malaquias: "ml",
      malachi: "ml",
      atos: "at",
      acts: "at",
      "1corintios": "1co",
      "2corintios": "2co",
      "1corinthians": "1co",
      "2corinthians": "2co",
      galatas: "gl",
      galatians: "gl",
      efesios: "ef",
      ephesians: "ef",
      filipenses: "fp",
      philippians: "fp",
      colossenses: "cl",
      colossians: "cl",
      "1tessalonicenses": "1ts",
      "2tessalonicenses": "2ts",
      "1thessalonians": "1ts",
      "2thessalonians": "2ts",
      "1timoteo": "1tm",
      "2timoteo": "2tm",
      "1timothy": "1tm",
      "2timothy": "2tm",
      tito: "tt",
      titus: "tt",
      filemom: "fm",
      philemon: "fm",
      hebreus: "hb",
      hebrews: "hb",
      tiago: "tg",
      james: "tg",
      "1pedro": "1pe",
      "2pedro": "2pe",
      "1peter": "1pe",
      "2peter": "2pe",
      "1joao": "1jo",
      "2joao": "2jo",
      "3joao": "3jo",
      "1john": "1jo",
      "2john": "2jo",
      "3john": "3jo",
      judas: "jd",
      jude: "jd",
      apocalipse: "ap",
      revelation: "ap"
    }
  },
  bibleapi: {
    baseUrl: "https://bible-api.com",
    versions: ["web", "kjv"],
    bookNames: {
      joao: "john",
      john: "john",
      juan: "john",
      salmos: "psalms",
      psalms: "psalms",
      genesis: "genesis",
      mateus: "matthew",
      matthew: "matthew",
      mateo: "matthew",
      marcos: "mark",
      mark: "mark",
      lucas: "luke",
      luke: "luke",
      romanos: "romans",
      romans: "romans",
      exodus: "exodus",
      leviticus: "leviticus",
      numbers: "numbers",
      deuteronomy: "deuteronomy",
      joshua: "joshua",
      judges: "judges",
      ruth: "ruth",
      "1samuel": "1 Samuel",
      "2samuel": "2 Samuel",
      "1kings": "1 Kings",
      "2kings": "2 Kings",
      "1chronicles": "1 Chronicles",
      "2chronicles": "2 Chronicles",
      ezra: "ezra",
      nehemiah: "nehemiah",
      esther: "esther",
      job: "job",
      proverbs: "proverbs",
      ecclesiastes: "ecclesiastes",
      songofsolomon: "Song of Solomon",
      isaiah: "isaiah",
      jeremiah: "jeremiah",
      lamentations: "lamentations",
      ezekiel: "ezekiel",
      daniel: "daniel",
      hosea: "hosea",
      joel: "joel",
      amos: "amos",
      obadiah: "obadiah",
      jonah: "jonah",
      micah: "micah",
      nahum: "nahum",
      habakkuk: "habakkuk",
      zephaniah: "zephaniah",
      haggai: "haggai",
      zechariah: "zechariah",
      malachi: "malachi",
      acts: "acts",
      "1corinthians": "1 Corinthians",
      "2corinthians": "2 Corinthians",
      galatians: "galatians",
      ephesians: "ephesians",
      philippians: "philippians",
      colossians: "colossians",
      "1thessalonians": "1 Thessalonians",
      "2thessalonians": "2 Thessalonians",
      "1timothy": "1 Timothy",
      "2timothy": "2 Timothy",
      titus: "titus",
      philemon: "philemon",
      hebrews: "hebrews",
      james: "james",
      "1peter": "1 Peter",
      "2peter": "2 Peter",
      "1john": "1 John",
      "2john": "2 John",
      "3john": "3 John",
      jude: "jude",
      revelation: "revelation",
      apocalipse: "revelation"
    }
  },
  githubbible: {
    baseUrl: "https://raw.githubusercontent.com/maatheusgois/bible/main/versions/pt-br",
    versions: ["aa", "acf", "arc", "kja", "nvi"],
    bookNames: {
      genesis: "gn",
      genese: "gn",
      exodo: "ex",
      levitico: "lv",
      numeros: "nm",
      deuteronomio: "dt",
      josue: "js",
      juizes: "jud",
      rute: "rt",
      "1samuel": "1sm",
      "2samuel": "2sm",
      "1reis": "1kgs",
      "2reis": "2kgs",
      "1cronicas": "1ch",
      "2cronicas": "2ch",
      esdras: "ezr",
      neemias: "ne",
      ester: "et",
      jo: "job",
      salmos: "ps",
      proverbios: "prv",
      eclesiastes: "ec",
      cantares: "so",
      isaias: "is",
      jeremias: "jr",
      lamentacoes: "lm",
      ezequiel: "ez",
      daniel: "dn",
      oseias: "ho",
      joel: "jl",
      amos: "am",
      obadias: "ob",
      jonas: "jn",
      miqueias: "mi",
      naum: "na",
      habacuque: "hk",
      sofonias: "zp",
      ageu: "hg",
      zacarias: "zc",
      malaquias: "ml",
      mateus: "mt",
      marcos: "mk",
      lucas: "lk",
      joao: "jo",
      atos: "act",
      romanos: "rm",
      "1corintios": "1co",
      "2corintios": "2co",
      galatas: "gl",
      efesios: "eph",
      filipenses: "ph",
      colossenses: "cl",
      "1tessalonicenses": "1ts",
      "2tessalonicenses": "2ts",
      "1timoteo": "1tm",
      "2timoteo": "2tm",
      tito: "tt",
      filemom: "phm",
      hebreus: "hb",
      tiago: "jm",
      "1pedro": "1pe",
      "2pedro": "2pe",
      "1joao": "1jo",
      "2joao": "2jo",
      "3joao": "3jo",
      judas: "jd",
      apocalipse: "re"
    }
  }
};

const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".webmanifest": "application/manifest+json; charset=utf-8",
  ".png": "image/png",
  ".svg": "image/svg+xml"
};

function sendFile(response, filePath) {
  fs.readFile(filePath, (error, content) => {
    if (error) {
      response.writeHead(error.code === "ENOENT" ? 404 : 500);
      response.end(error.code === "ENOENT" ? "Not found" : "Server error");
      return;
    }

    response.writeHead(200, {
      "Content-Type": types[path.extname(filePath)] || "application/octet-stream"
    });
    response.end(content);
  });
}

function readBody(request) {
  return new Promise((resolve, reject) => {
    let body = "";
    request.on("data", (chunk) => {
      body += chunk;
      if (body.length > 20_000) {
        request.destroy();
        reject(new Error("Payload too large"));
      }
    });
    request.on("end", () => resolve(body));
    request.on("error", reject);
  });
}

function sendJson(response, status, payload) {
  response.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store"
  });
  response.end(JSON.stringify(payload));
}

function fallbackReference(language, question) {
  const normalized = question
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

  const references = {
    pt: [
      { match: ["ansiedade", "medo", "preocupacao"], text: "Filipenses 4:6-7 e Mateus 6:25-34" },
      { match: ["perdao", "culpa", "arrependimento"], text: "1 João 1:9, Efésios 4:32 e Mateus 18:21-22" },
      { match: ["familia", "casamento", "filhos"], text: "Josué 24:15, Efésios 5:21-33 e Provérbios 22:6" },
      { match: ["oracao", "orar"], text: "Mateus 6:9-13, 1 Tessalonicenses 5:17 e Jeremias 33:3" }
    ],
    en: [
      { match: ["anxiety", "fear", "worry"], text: "Philippians 4:6-7 and Matthew 6:25-34" },
      { match: ["forgiveness", "guilt", "repentance"], text: "1 John 1:9, Ephesians 4:32, and Matthew 18:21-22" },
      { match: ["family", "marriage", "children"], text: "Joshua 24:15, Ephesians 5:21-33, and Proverbs 22:6" },
      { match: ["prayer", "pray"], text: "Matthew 6:9-13, 1 Thessalonians 5:17, and Jeremiah 33:3" }
    ],
    es: [
      { match: ["ansiedad", "miedo", "preocupacion"], text: "Filipenses 4:6-7 y Mateo 6:25-34" },
      { match: ["perdon", "culpa", "arrepentimiento"], text: "1 Juan 1:9, Efesios 4:32 y Mateo 18:21-22" },
      { match: ["familia", "matrimonio", "hijos"], text: "Josué 24:15, Efesios 5:21-33 y Proverbios 22:6" },
      { match: ["oracion", "orar"], text: "Mateo 6:9-13, 1 Tesalonicenses 5:17 y Jeremias 33:3" }
    ]
  };

  const found = (references[language] || references.pt).find((item) =>
    item.match.some((word) => normalized.includes(word))
  );

  return found ? found.text : "Marcos 16:15, 2 Timóteo 3:16-17, Salmos 119:105";
}

function fallbackAnswer(language, question) {
  const reference = fallbackReference(language, question);
  const sections = {
    pt: {
      answer: `Comece estudando ${reference}. O ideIA ainda está usando a orientação local, então a resposta é inicial e deve levar você ao texto bíblico.`,
      references: reference,
      application: "Leia o texto completo, anote uma atitude prática para hoje e transforme a preocupação em oração objetiva.",
      pastoral: "ore e converse com uma liderança cristã madura quando a decisão envolver aconselhamento pessoal."
    },
    en: {
      answer: `Start by studying ${reference}. ideIA is still using local guidance, so this is an initial answer meant to lead you back to Scripture.`,
      references: reference,
      application: "Read the full passage, write down one practical step for today, and turn worry into specific prayer.",
      pastoral: "pray, and talk with mature Christian leadership when the decision involves personal counsel."
    },
    es: {
      answer: `Comienza estudiando ${reference}. ideIA todavía usa orientación local, así que esta es una respuesta inicial para llevarte al texto bíblico.`,
      references: reference,
      application: "Lee el pasaje completo, anota una accion practica para hoy y convierte la preocupacion en oracion especifica.",
      pastoral: "ora y conversa con liderazgo cristiano maduro cuando la decision implique consejo personal."
    }
  };
  const selected = sections[language] || sections.pt;

  return {
    answer: `${selected.answer} ${selected.application} ${selected.pastoral}`,
    references: reference,
    sections: selected,
    source: "local"
  };
}

function instructionsFor(language) {
  const names = {
    pt: "portugues do Brasil",
    en: "English",
    es: "espanol"
  };

  return [
    `Responda em ${names[language] || names.pt}.`,
    "Você é o assistente bíblico do app ideIA.",
    "Ajude o usuário a estudar a Bíblia com clareza, humildade e fidelidade cristã.",
    "Sempre inclua referências bíblicas relevantes.",
    "Organize a resposta em quatro partes curtas: Resposta, Referencias, Aplicacao pratica e Orientacao pastoral.",
    "Não invente versículos, não substitua aconselhamento pastoral, médico, legal ou psicológico.",
    "Quando o tema for sensível, responda com cuidado e recomende procurar liderança cristã madura e ajuda profissional adequada.",
    "Quando usar a frase de orientação pastoral, escreva exatamente: ore e converse com uma liderança cristã madura quando a decisão envolver aconselhamento pessoal.",
    "Mantenha a resposta curta, pratica e acolhedora em ate 140 palavras."
  ].join(" ");
}

async function askOpenAi(language, question) {
  if (!process.env.OPENAI_API_KEY) {
    return fallbackAnswer(language, question);
  }

  const apiResponse = await fetch("https://api.openai.com/v1/responses", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${process.env.OPENAI_API_KEY}`
    },
    body: JSON.stringify({
      model: openAiModel,
      instructions: instructionsFor(language),
      input: question,
      store: false
    })
  });

  if (!apiResponse.ok) {
    const errorText = await apiResponse.text();
    throw new Error(`OpenAI API error ${apiResponse.status}: ${errorText}`);
  }

  const data = await apiResponse.json();
  return {
    answer: data.output_text || "Não foi possível gerar uma resposta agora.",
    references: null,
    source: "openai"
  };
}

function normalizeKey(value) {
  return String(value || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]/g, "");
}

function normalizeBibleChapter(provider, version, book, chapter, payload) {
  const source = {
    provider,
    version,
    book,
    chapter: Number(chapter)
  };

  if (Array.isArray(payload?.verses)) {
    return {
      ...source,
      bookName: payload.book?.name || book,
      versionName: payload.version?.name || version,
      verses: payload.verses.map((verse) => ({
        number: Number(verse.number),
        text: String(verse.text || "").trim()
      }))
    };
  }

  if (Array.isArray(payload)) {
    return {
      ...source,
      bookName: book,
      versionName: version,
      verses: payload.map((verse, index) => ({
        number: Number(verse.number || index + 1),
        text: String(verse.text || verse).trim()
      }))
    };
  }

  throw new Error("Unexpected Bible provider response");
}

async function fetchBibleChapter(params) {
  const providerKey = params.get("provider") || "abibliadigital";
  const provider = bibleProviders[providerKey];
  if (!provider) {
    throw new Error("Unsupported Bible provider");
  }

  const version = normalizeKey(params.get("version") || "acf");
  const bookKey = normalizeKey(params.get("book") || "joao");
  const chapter = Number(params.get("chapter") || 1);
  const book = provider.bookCodes?.[bookKey] || provider.bookNames?.[bookKey] || bookKey;

  if (!provider.versions.includes(version)) {
    throw new Error("Unsupported version for this provider");
  }

  if (!Number.isInteger(chapter) || chapter < 1 || chapter > 150) {
    throw new Error("Invalid chapter");
  }

  if (providerKey === "bibleapi") {
    const url = `${provider.baseUrl}/${encodeURIComponent(`${book} ${chapter}`)}?translation=${encodeURIComponent(version)}`;
    const apiResponse = await fetch(url);
    if (!apiResponse.ok) {
      throw new Error(`Bible provider error ${apiResponse.status}`);
    }

    const payload = await apiResponse.json();
    return {
      provider: providerKey,
      version,
      book,
      bookName: payload.reference?.replace(/\s+\d+.*/, "") || book,
      chapter,
      versionName: payload.translation_name || version,
      verses: (payload.verses || []).map((verse) => ({
        number: Number(verse.verse),
        text: String(verse.text || "").trim()
      }))
    };
  }

  if (providerKey === "githubbible") {
    const url = `${provider.baseUrl}/${encodeURIComponent(version)}/${encodeURIComponent(book)}/${encodeURIComponent(book)}.json`;
    const apiResponse = await fetch(url);
    if (!apiResponse.ok) {
      throw new Error(`Bible provider error ${apiResponse.status}`);
    }

    const payload = await apiResponse.json();
    const verses = payload.chapters?.[chapter - 1];
    if (!Array.isArray(verses)) {
      throw new Error("Bible chapter not found");
    }

    return {
      provider: providerKey,
      version,
      book,
      bookName: payload.name || book,
      chapter,
      versionName: version.toUpperCase(),
      verses: verses.map((text, index) => ({
        number: index + 1,
        text: String(text || "").trim()
      }))
    };
  }

  const url = `${provider.baseUrl}/verses/${encodeURIComponent(version)}/${encodeURIComponent(book)}/${chapter}`;
  const apiResponse = await fetch(url);
  if (!apiResponse.ok) {
    throw new Error(`Bible provider error ${apiResponse.status}`);
  }

  const payload = await apiResponse.json();
  return normalizeBibleChapter(providerKey, version, book, chapter, payload);
}

const server = http.createServer((request, response) => {
  if (request.method === "POST" && request.url === "/api/ask") {
    readBody(request)
      .then((body) => {
        const payload = JSON.parse(body || "{}");
        const question = String(payload.question || "").trim();
        const language = ["pt", "en", "es"].includes(payload.language) ? payload.language : "pt";

        if (!question) {
          sendJson(response, 400, { error: "Question is required" });
          return null;
        }

        return askOpenAi(language, question).then((answer) => sendJson(response, 200, answer));
      })
      .catch((error) => {
        sendJson(response, 500, { error: error.message || "Unexpected error" });
      });
    return;
  }

  const url = new URL(request.url, `http://${request.headers.host}`);
  if (request.method === "GET" && url.pathname === "/api/bible/chapter") {
    fetchBibleChapter(url.searchParams)
      .then((chapter) => sendJson(response, 200, chapter))
      .catch((error) => sendJson(response, 502, { error: error.message || "Bible provider failed" }));
    return;
  }

  const requestedPath = url.pathname === "/" ? "/index.html" : url.pathname;
  const filePath = path.normalize(path.join(root, requestedPath));

  if (!filePath.startsWith(root)) {
    response.writeHead(403);
    response.end("Forbidden");
    return;
  }

  sendFile(response, filePath);
});

server.listen(requestedPort, "127.0.0.1", () => {
  console.log(`ideIA app running at http://127.0.0.1:${requestedPort}`);
});
