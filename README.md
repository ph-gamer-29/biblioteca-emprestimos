# Biblioteca — API e interface

Protótipo de sistema de biblioteca em um único arquivo `app.js`, com front-end HTML/CSS/JS servido pelo Express e API REST.

## Executar
1. Instale Node.js.
2. No terminal, dentro desta pasta, rode `npm install`.
3. Rode `npm start`.
4. Acesse `http://localhost:3000`.

## Rotas
- Livros: `GET/POST /api/livros`, `GET/PUT/DELETE /api/livros/:id`
- Leitores: `GET/POST /api/leitores`, `GET/PUT/DELETE /api/leitores/:id`
- Empréstimos: `GET/POST /api/emprestimos`, `GET/PUT/DELETE /api/emprestimos/:id`, `PATCH /api/emprestimos/:id/devolucao`

Os dados ficam em memória e são apagados quando o servidor reinicia. É um protótipo didático, sem autenticação e sem banco de dados.
