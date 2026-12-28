# Gerador de senha

Gera senhas do tamanho escolhido, com letras maiúsculas, minúsculas, números e símbolos. Os caracteres são sorteados com `crypto.getRandomValues`, sem o viés do resto da divisão, em vez de `Math.random`, que é previsível. Feito em HTML, CSS e JavaScript, sem dependências.

## Rodando

Os scripts são módulos ES, que o navegador não carrega por `file://`. Qualquer servidor estático serve:

```bash
python3 -m http.server
```

## Licença

MIT. Veja [LICENSE](LICENSE).
