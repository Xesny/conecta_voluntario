# Conecta Voluntário

Plataforma web para divulgação de oportunidades de voluntariado.
Projeto de Extensão – Análise e Desenvolvimento de Sistemas (Unisepe).

## Tecnologias
- HTML5, CSS3 e JavaScript puro (sem frameworks)
- Dados salvos no LocalStorage do navegador (não precisa de servidor nem banco)

## Arquivos
| Arquivo | O que tem |
|---|---|
| `index.html` | Estrutura das telas (início, login/cadastro, painel e janela de detalhes) |
| `style.css` | Visual e versão para celular (responsivo) |
| `script.js` | Classes `Instituicao`, `Oportunidade`, `Inscricao`, o "banco" (LocalStorage) e todas as funções |

## Como rodar
Basta abrir o `index.html` no navegador (dois cliques). Não precisa instalar nada.

Login de teste da instituição:
- E-mail: `contato@amigosdoabrigo.org`
- Senha: `123456`

Para "zerar" os dados de teste: abra o console do navegador (F12) e rode `localStorage.clear()`, depois recarregue a página.

## Como publicar grátis (GitHub Pages)
1. Crie um repositório no GitHub (ex.: `conecta-voluntario`) e envie os 3 arquivos.
2. No repositório: **Settings → Pages → Branch: main → / (root) → Save**.
3. Em 1–2 minutos o site fica no ar em `https://SEU-USUARIO.github.io/conecta-voluntario/`.

## Funcionalidades
**Voluntário:** ver oportunidades, buscar, filtrar (categoria, cidade, presencial/remoto), ver detalhes e se inscrever.
**Instituição:** cadastrar-se, entrar/sair, criar, editar e excluir oportunidades, ver inscritos.

## Observação
Como os dados ficam no navegador, cada computador tem sua própria "base". Para uso real, o próximo passo
seria trocar o objeto `Banco` do `script.js` por um banco em servidor (ex.: Firebase ou MySQL).
