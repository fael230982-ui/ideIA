# ideIA

Aplicativo web/PWA para levar a Palavra de Deus a todos com apoio de IA.

## Rodar localmente

```powershell
node dev-server.js
```

Acesse `http://127.0.0.1:3001`.

## Publicação web

O projeto inclui o workflow `.github/workflows/pages.yml` para publicar no GitHub Pages a cada push na branch `main`.

Depois do primeiro push com esse workflow, confira em GitHub:

`Settings > Pages > Build and deployment > Source > GitHub Actions`

URL esperada do site:

`https://fael230982-ui.github.io/ideIA/`

No GitHub Pages, a leitura bíblica usa fallback direto para JSON público quando o endpoint local `/api` não está disponível. A IA real continua exigindo um backend com `OPENAI_API_KEY`.

## Ativar IA real

Configure as variáveis de ambiente antes de iniciar o servidor:

```powershell
$env:OPENAI_API_KEY="sua-chave"
$env:OPENAI_MODEL="gpt-5.2"
node dev-server.js
```

Sem `OPENAI_API_KEY`, o app continua funcionando com respostas locais por tema.

## Versões da Bíblia

O leitor já permite navegar pelos 66 livros e capítulos usando versões completas em inglês via `bible-api.com`:

- World English Bible completa (`web`)
- King James Version completa (`kjv`)

Também há versões completas em português no seletor principal, carregadas por API para teste:

- Almeida Corrigida Fiel completa (`acf`)
- Nova Versão Internacional completa (`nvi`)
- Almeida Revisada Imprensa Bíblica completa (`aa`)
- Almeida Revista e Corrigida completa (`arc`)
- King James Fiel completa (`kja`)
- Almeida Revista e Atualizada completa (`ra`)

As versões `acf`, `nvi`, `aa`, `arc` e `kja` usam JSON público do repositório `MaatheusGois/bible`. A versão `ra` está preparada via ABíbliaDigital. Todas ainda precisam de validação formal de licença antes de publicação comercial ou distribuição em larga escala.

Essas versões são carregadas por JSON sob demanda, mantendo o app leve para teste. A mesma arquitetura aceita depois uma base offline em JSON no formato `Livro > Capítulo > Versículo`.

O diretório `data/` documenta o formato esperado para futuras bases offline.

O catálogo inicial de versões usa como referência pública a lista de traduções do Bíblia Online:

https://www.bibliaonline.com.br/traducoes?b=acf

Essa lista serve como referência de nomes e códigos. O texto completo de cada tradução só deve ser importado quando a licença permitir ou houver autorização do detentor.

## Licenças

O acompanhamento das permissões de traduções bíblicas fica em `LICENSES.md`.

## APIs candidatas

- ABíbliaDigital: https://www.abibliadigital.com.br/
- Bíblia Search API: https://pesquisarnabiblia.com.br/api-projeto/public/
- Bíblia em Português: https://bibliaemportugues.com.br/
- bible-api.com: https://bible-api.com/
- API.Bible: https://docs.api.bible/
- MaatheusGois/bible JSON: https://github.com/MaatheusGois/bible

Prioridade técnica sugerida: começar por uma API sem chave para protótipo, manter um adaptador por provedor e depois migrar as versões licenciadas para uma fonte autorizada.

## Proxy de Bíblia

O servidor local expõe um endpoint único para o leitor:

```text
GET /api/bible/chapter?provider=abibliadigital&version=acf&book=joao&chapter=1
GET /api/bible/chapter?provider=githubbible&version=acf&book=joao&chapter=1
GET /api/bible/chapter?provider=bibleapi&version=web&book=john&chapter=1
```

Resposta normalizada esperada:

```json
{
  "provider": "abibliadigital",
  "version": "acf",
  "bookName": "João",
  "chapter": 1,
  "verses": [{ "number": 1, "text": "..." }]
}
```

Se o provedor externo falhar, o app mantém a leitura local de amostra e mostra aviso na tela.

## Checklist de publicação

- Revisar visual em celular e desktop.
- Definir domínio e hospedagem HTTPS.
- Configurar `OPENAI_API_KEY` no ambiente do servidor, nunca no frontend.
- Definir provedor bíblico inicial para produção.
- Importar somente traduções livres ou licenciadas.
- Revisar política de IA e termos de uso.
- Validar PWA em Android e iOS.
- Preparar empacotamento futuro para lojas mobile.
