# Bases bíblicas offline

Este diretório fica reservado para traduções que possam ser distribuídas dentro do app.

Formato recomendado:

```json
[
  {
    "book": "Genesis",
    "chapters": [
      {
        "chapter": 1,
        "verses": [
          { "verse": 1, "text": "No princípio..." }
        ]
      }
    ]
  }
]
```

Regras antes de importar:

- confirmar se a tradução é domínio público, licença aberta ou possui autorização formal;
- registrar a fonte em `LICENSES.md`;
- preservar créditos exigidos pelo detentor;
- evitar colocar traduções protegidas no repositório sem permissão.
