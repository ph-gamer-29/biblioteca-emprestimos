const express = require("express");
const app = express();
app.use(express.json());
require('dotenv').config();
const supabase = require('./supabase');
const livros = [];
const leitores = [];
const emprestimos = [];
let nextLivro = 1, nextLeitor = 1, nextEmprestimo = 1;

const html = `<!doctype html>
<html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Biblioteca • Empréstimos</title>
<style>
:root {
  --bg: #050b16;
  --surface: #0b1729;
  --surface-2: #10213a;
  --border: #203b5c;
  --text: #f1f7ff;
  --muted: #a5bdd9;
  --blue: #0051ff;
  --cyan: #00c8ff;
  --danger: #ff5364;
  --success: #20d6a2;
}

* {
  box-sizing: border-box;
}

body {
  margin: 0;
  background:
    radial-gradient(ellipse at top left, #0b2850 0, transparent 38%),
    var(--bg);
  color: var(--text);
  font: 15px/1.5 system-ui, -apple-system, "Segoe UI", sans-serif;
}

header {
  padding: 28px max(20px, calc((100% - 1180px) / 2));
  background: linear-gradient(115deg, #071326, #0b2850 65%, #06101f);
  border-bottom: 1px solid var(--border);
  box-shadow: 0 8px 35px #0008;
}

header .eyebrow {
  color: var(--cyan);
  text-transform: uppercase;
  letter-spacing: .15em;
  font-size: 12px;
  font-weight: 800;
}

h1 {
  margin: 5px 0;
  font-size: clamp(27px, 4vw, 40px);
  line-height: 1.2;
}

header p {
  margin: 8px 0 0;
  color: var(--muted);
}

main {
  max-width: 1180px;
  margin: 28px auto;
  padding: 0 20px 45px;
}

.stats {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
  margin-bottom: 20px;
}

.stat,
.panel {
  background: linear-gradient(145deg, #0d1c31, #091426);
  border: 1px solid var(--border);
  border-radius: 16px;
  box-shadow: 0 12px 28px #0004;
}

.stat {
  padding: 20px 22px;
}

.stat span {
  color: var(--muted);
  font-size: 13px;
}

.stat strong {
  display: block;
  margin-top: 5px;
  color: var(--cyan);
  font-size: 32px;
  line-height: 1.2;
}

.layout {
  display: grid;
  grid-template-columns: minmax(280px, .9fr) minmax(0, 1.3fr);
  gap: 18px;
}

.panel {
  padding: 22px;
  margin-bottom: 18px;
}

h2 {
  margin: 0 0 18px;
  font-size: 19px;
  font-weight: 750;
}

.field {
  display: grid;
  gap: 7px;
  margin-bottom: 14px;
}

.field label {
  color: #d5e7fa;
  font-size: 13px;
  font-weight: 700;
}

input,
select {
  width: 100%;
  min-width: 0;
  padding: 12px 14px;
  border: 1px solid #2b4b70;
  border-radius: 10px;
  background: #10213a;
  color: var(--text);
  font: inherit;
}

input::placeholder {
  color: #81b98a;
}

input:focus,
select:focus {
  outline: 2px solid #087cff70;
  border-color: var(--cyan);
}

button {
  border: 1px solid transparent;
  border-radius: 10px;
  padding: 11px 16px;
  background: linear-gradient(110deg, #00b9ed, #075cff);
  color: white;
  font: inherit;
  font-weight: 750;
  cursor: pointer;
  transition: filter .15s ease, transform .15s ease;
}

button:hover {
  filter: brightness(1.12);
}

button:active {
  transform: translateY(1px);
}

button.secondary,
.tabs button {
  background: #142640;
  border-color: #294563;
  color: #d6e8fb;
}

button.small {
  padding: 7px 10px;
  font-size: 12px;
}

.notice {
  min-height: 22px;
  margin: 0 0 14px;
  font-weight: 650;
}

.notice.error {
  color: #ff7c8b;
}

.notice.ok {
  color: var(--success);
}

.tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 16px;
}

.tabs button {
  padding: 9px 14px;
}

.tabs button.active {
  background: linear-gradient(110deg, #00b9ed, #075cff);
  border-color: #138bff;
  color: white;
  box-shadow: 0 0 16px #007bff40;
}

.tab {
  display: none;
}

.tab.active {
  display: block;
}

.table-wrap {
  overflow-x: auto;
  border: 1px solid #1c3552;
  border-radius: 10px;
}

table {
  width: 100%;
  border-collapse: collapse;
  white-space: nowrap;
}

th,
td {
  padding: 12px 11px;
  border-bottom: 1px solid #1c3552;
  text-align: left;
  font-size: 13px;
}

th {
  background: #13243a;
  color: #a9c5e4;
  font-weight: 750;
}

td {
  color: #e1edfa;
}

tr:last-child td {
  border-bottom: 0;
}

.pill {
  display: inline-block;
  padding: 4px 9px;
  border-radius: 99px;
  background: #103e37;
  color: #6df0c3;
  font-size: 12px;
  font-weight: 750;
}

.pill.late {
  background: #4a2d13;
  color: #ffc16b;
}

.pill.out {
  background: #17345a;
  color: #8fc5ff;
}

.empty {
  padding: 20px;
  color: var(--muted);
  text-align: center;
}

.section-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 12px;
}

.section-head h2 {
  margin: 0;
}

.hint {
  margin-top: 12px;
  color: var(--muted);
  font-size: 12px;
}

@media (max-width: 850px) {
  .layout {
    grid-template-columns: 1fr;
  }

  .stats {
    gap: 10px;
  }

  .stat {
    padding: 15px;
  }
}

@media (max-width: 520px) {
  header {
    padding: 22px 18px;
  }

  main {
    margin-top: 18px;
    padding: 0 12px 30px;
  }

  .stats {
    grid-template-columns: 1fr;
  }

  .stat {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .stat strong {
    margin: 0;
    font-size: 25px;
  }

  .panel {
    padding: 16px;
  }

  .section-head {
    align-items: flex-start;

}
</style>
</head>
<body><header><div class="eyebrow">Painel da biblioteca</div><h1>Empréstimos de livros</h1><p>Cadastre o acervo, acompanhe retiradas e registre devoluções.</p></header>
<main>
<div class="stats"><div class="stat"><span>Livros no acervo</span><strong id="countBooks">0</strong></div><div class="stat"><span>Em empréstimo</span><strong id="countOut">0</strong></div><div class="stat"><span>Devoluções atrasadas</span><strong id="countLate">0</strong></div></div>
<div id="notice" class="notice" role="status"></div>
<div class="layout"><div>
<section class="panel"><h2>Cadastrar livro</h2><form id="bookForm">
<div class="field"><label for="title">Título</label><input id="title" name="titulo" placeholder="Ex.: Dom Casmurro" required></div>
<div class="field"><label for="author">Autor</label><input id="author" name="autor" placeholder="Nome do autor" required></div>
<div class="field"><label for="year">Ano de publicação</label><input id="year" name="ano" type="number" min="1" max="2100" placeholder="1899" required></div>
<button type="submit">Adicionar livro</button></form></section>
<section class="panel"><h2>Cadastrar leitor</h2><form id="readerForm">
<div class="field"><label for="readerName">Nome completo</label><input id="readerName" name="nome" placeholder="Nome do leitor" required></div>
<div class="field"><label for="readerEmail">E-mail</label><input id="readerEmail" name="email" type="email" placeholder="nome@email.com" required></div>
<button type="submit">Adicionar leitor</button></form></section>
<section class="panel"><h2>Novo empréstimo</h2><form id="loanForm">
<div class="field"><label for="bookId">Livro disponível</label><select id="bookId" name="livroId" required><option value="">Cadastre um livro primeiro</option></select></div>
<div class="field"><label for="readerId">Leitor</label><select id="readerId" name="leitorId" required><option value="">Cadastre um leitor primeiro</option></select></div>
<div class="field"><label for="loanDate">Data de retirada</label><input id="loanDate" name="dataEmprestimo" type="date" required></div>
<div class="field"><label for="dueDate">Devolução prevista</label><input id="dueDate" name="dataDevolucaoPrevista" type="date" required></div>
<button type="submit">Registrar empréstimo</button></form><p class="hint">A data prevista deve ser posterior à retirada.</p></section>
</div><div>
<section class="panel"><div class="section-head"><h2>Registros</h2><button class="secondary small" id="refresh">Atualizar</button></div>
<div class="tabs"><button class="active" data-tab="loans">Empréstimos</button><button data-tab="books">Livros</button><button data-tab="readers">Leitores</button></div>
<div id="loans" class="tab active"><div class="table-wrap"><table><thead><tr><th>Livro / leitor</th><th>Prazo</th><th>Status</th><th>Ação</th></tr></thead><tbody id="loanRows"></tbody></table></div></div>
<div id="books" class="tab"><div class="table-wrap"><table><thead><tr><th>Livro</th><th>Autor</th><th>Status</th></tr></thead><tbody id="bookRows"></tbody></table></div></div>
<div id="readers" class="tab"><div class="table-wrap"><table><thead><tr><th>Leitor</th><th>E-mail</th></tr></thead><tbody id="readerRows"></tbody></table></div></div>
<p class="hint">Protótipo para demonstração. Os dados ficam em memória e são apagados ao reiniciar o servidor.</p></section>
</div></div></main>
<script>
const $=id=>document.getElementById(id);
async function api(path,method="GET",body){const r=await fetch("/api"+path,{method,headers:{"Content-Type":"application/json"},body:body?JSON.stringify(body):undefined});const data=await r.json();if(!r.ok)throw Error(data.erro||"Não foi possível concluir a operação.");return data}
function say(msg,error=false){$("notice").textContent=msg;$("notice").className="notice "+(error?"error":"ok")}
function cell(row,text){const td=document.createElement("td");td.textContent=text??"—";row.append(td);return td}
function row(target,values){const tr=document.createElement("tr");values.forEach(v=>cell(tr,v));$(target).append(tr);return tr}
function dateToday(){return new Date().toLocaleDateString("en-CA")}
async function load(){try{const [books,readers,loans]=await Promise.all([api("/livros"),api("/leitores"),api("/emprestimos")]);
$("countBooks").textContent=books.length;$("countOut").textContent=loans.filter(x=>x.status!=="devolvido").length;$("countLate").textContent=loans.filter(x=>x.status==="atrasado").length;
const bs=$("bookId"),rs=$("readerId");bs.replaceChildren(new Option("Selecione um livro",""));rs.replaceChildren(new Option("Selecione um leitor",""));
books.filter(b=>b.disponivel).forEach(b=>bs.add(new Option(b.titulo+" — "+b.autor,b.id)));readers.forEach(r=>rs.add(new Option(r.nome,r.id)));
$("loanRows").replaceChildren();$("bookRows").replaceChildren();$("readerRows").replaceChildren();
if(!loans.length){const tr=row("loanRows",["Nenhum empréstimo registrado","","",""]);tr.firstChild.colSpan=4}
loans.forEach(l=>{const b=books.find(x=>x.id===l.livroId),r=readers.find(x=>x.id===l.leitorId);const tr=document.createElement("tr");cell(tr,(b?.titulo||"Livro removido")+" / "+(r?.nome||"Leitor removido"));cell(tr,l.dataDevolucaoPrevista);const status=cell(tr,"");const span=document.createElement("span");span.className="pill "+(l.status==="atrasado"?"late":l.status==="devolvido"?"":"out");span.textContent=l.status;status.append(span);const action=cell(tr,"");if(l.status!=="devolvido"){const btn=document.createElement("button");btn.className="small";btn.textContent="Devolver";btn.onclick=async()=>{try{await api("/emprestimos/"+l.id+"/devolucao","PATCH");say("Devolução registrada.");await load()}catch(e){say(e.message,true)}};action.append(btn)}else action.textContent="Concluído";$("loanRows").append(tr)});
books.forEach(b=>{const tr=row("bookRows",[b.titulo,b.autor,""]);const span=document.createElement("span");span.className="pill "+(b.disponivel?"":"out");span.textContent=b.disponivel?"Disponível":"Emprestado";tr.lastChild.replaceChildren(span)});
readers.forEach(r=>row("readerRows",[r.nome,r.email]));
}catch(e){say(e.message,true)}}
async function submit(form,path,convert){$(form).addEventListener("submit",async ev=>{ev.preventDefault();const data=Object.fromEntries(new FormData(ev.currentTarget));if(convert)convert(data);try{await api(path,"POST",data);ev.currentTarget.reset();say("Cadastro realizado com sucesso.");await load()}catch(e){say(e.message,true)}})}
submit("bookForm","/livros",d=>d.ano=Number(d.ano));
submit("readerForm","/leitores");
submit("loanForm","/emprestimos",d=>{d.livroId=Number(d.livroId);d.leitorId=Number(d.leitorId)});
$("loanDate").value=dateToday();const due=new Date();due.setDate(due.getDate()+14);$("dueDate").value=due.toLocaleDateString("en-CA");
document.querySelectorAll("[data-tab]").forEach(btn=>btn.onclick=()=>{document.querySelectorAll("[data-tab]").forEach(b=>b.classList.toggle("active",b===btn));document.querySelectorAll(".tab").forEach(t=>t.classList.toggle("active",t.id===btn.dataset.tab))});
$("refresh").onclick=load;load();
</script></body></html>`;

app.get("/", (req, res) => res.type("html").send(html));

// LIVROS: listar, consultar, cadastrar, atualizar e excluir
app.get('/api/livros', async (req, res) => {
  const { data, error } = await supabase
    .from('livros')
    .select('*')
    .order('id', { ascending: true });

  if (error) return res.status(500).json({ error: error.message });
  res.json(data);
});

app.get('/api/livros/:id', async (req, res) => {
  const { data, error } = await supabase
    .from('livros')
    .select('*')
    .eq('id', req.params.id)
    .single();

  if (error) return res.status(404).json({ error: 'Livro não encontrado.' });
  res.json(data);
});

app.post('/api/livros', async (req, res) => {
  const { titulo, autor, ano } = req.body;

  if (!titulo || !autor || !Number.isInteger(Number(ano))) {
    return res.status(400).json({ error: 'Informe título, autor e ano válido.' });
  }

  const { data, error } = await supabase
    .from('livros')
    .insert([{
      titulo: titulo.trim(),
      autor: autor.trim(),
      ano: Number(ano),
      disponivel: true
    }])
    .select()
    .single();

  if (error) return res.status(500).json({ error: error.message });
  res.status(201).json(data);
});

app.put('/api/livros/:id', async (req, res) => {
  const { titulo, autor, ano } = req.body;

  if (!titulo || !autor || !Number.isInteger(Number(ano))) {
    return res.status(400).json({ error: 'Informe título, autor e ano válido.' });
  }

  const { data, error } = await supabase
    .from('livros')
    .update({
      titulo: titulo.trim(),
      autor: autor.trim(),
      ano: Number(ano)
    })
    .eq('id', req.params.id)
    .select()
    .single();

  if (error) return res.status(500).json({ error: error.message });
  res.json(data);
});

app.delete('/api/livros/:id', async (req, res) => {
  const { error } = await supabase
    .from('livros')
    .delete()
    .eq('id', req.params.id);

  if (error) return res.status(500).json({ error: error.message });
  res.status(204).end();
});
// LEITORES
app.get("/api/leitores", (req,res)=>res.json(leitores));
app.get("/api/leitores/:id",(req,res)=>{const x=leitores.find(x=>x.id===Number(req.params.id));if(!x)return res.status(404).json({erro:"Leitor não encontrado."});res.json(x)});
app.post("/api/leitores",(req,res)=>{
  const {nome,email}=req.body;
  if(typeof nome!=="string"||!nome.trim()||typeof email!=="string"||!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email))
    return res.status(400).json({erro:"Informe nome e e-mail válidos."});
  const x={id:nextLeitor++,nome:nome.trim(),email:email.trim()};leitores.push(x);res.status(201).json(x);
});
app.put("/api/leitores/:id",(req,res)=>{
  const x=leitores.find(x=>x.id===Number(req.params.id));if(!x)return res.status(404).json({erro:"Leitor não encontrado."});
  const {nome,email}=req.body;if(typeof nome!=="string"||!nome.trim()||typeof email!=="string"||!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email))return res.status(400).json({erro:"Dados inválidos."});
  Object.assign(x,{nome:nome.trim(),email:email.trim()});res.json(x);
});
app.delete("/api/leitores/:id",(req,res)=>{const i=leitores.findIndex(x=>x.id===Number(req.params.id));if(i<0)return res.status(404).json({erro:"Leitor não encontrado."});leitores.splice(i,1);res.status(204).end()});

// EMPRÉSTIMOS
function statusAtual(x){if(x.status!=="devolvido"&&x.dataDevolucaoPrevista<new Date().toISOString().slice(0,10))x.status="atrasado";return x}
app.get("/api/emprestimos",(req,res)=>res.json(emprestimos.map(statusAtual)));
app.get("/api/emprestimos/:id",(req,res)=>{const x=emprestimos.find(x=>x.id===Number(req.params.id));if(!x)return res.status(404).json({erro:"Empréstimo não encontrado."});res.json(statusAtual(x))});
app.post("/api/emprestimos",(req,res)=>{
  const {livroId,leitorId,dataEmprestimo,dataDevolucaoPrevista}=req.body;
  if(!Number.isInteger(livroId)||!Number.isInteger(leitorId)||!validDate(dataEmprestimo)||!validDate(dataDevolucaoPrevista)||dataDevolucaoPrevista<=dataEmprestimo)
    return res.status(400).json({erro:"Informe IDs válidos e datas corretas; a devolução deve ser posterior à retirada."});
  const livro=livros.find(x=>x.id===livroId), leitor=leitores.find(x=>x.id===leitorId);
  if(!livro||!leitor)return res.status(404).json({erro:"Livro ou leitor não encontrado."});
  if(emprestimos.some(x=>x.livroId===livroId&&x.status!=="devolvido"))return res.status(409).json({erro:"Este livro já está emprestado."});
  const x={id:nextEmprestimo++,livroId,leitorId,dataEmprestimo,dataDevolucaoPrevista,dataDevolucao:null,status:"emprestado"};
  emprestimos.push(x);livro.disponivel=false;res.status(201).json(x);
});
app.put("/api/emprestimos/:id",(req,res)=>{
  const x=emprestimos.find(x=>x.id===Number(req.params.id));if(!x)return res.status(404).json({erro:"Empréstimo não encontrado."});
  if(x.status==="devolvido")return res.status(409).json({erro:"Empréstimo já foi devolvido."});
  const {dataEmprestimo,dataDevolucaoPrevista}=req.body;
  if(!validDate(dataEmprestimo)||!validDate(dataDevolucaoPrevista)||dataDevolucaoPrevista<=dataEmprestimo)return res.status(400).json({erro:"Datas inválidas."});
  Object.assign(x,{dataEmprestimo,dataDevolucaoPrevista});res.json(statusAtual(x));
});
app.patch("/api/emprestimos/:id/devolucao",(req,res)=>{
  const x=emprestimos.find(x=>x.id===Number(req.params.id));if(!x)return res.status(404).json({erro:"Empréstimo não encontrado."});
  if(x.status==="devolvido")return res.status(409).json({erro:"Este livro já foi devolvido."});
  x.status="devolvido";x.dataDevolucao=new Date().toISOString().slice(0,10);
  const livro=livros.find(l=>l.id===x.livroId);if(livro)livro.disponivel=true;
  res.json(x);
});
app.delete("/api/emprestimos/:id",(req,res)=>{
  const i=emprestimos.findIndex(x=>x.id===Number(req.params.id));if(i<0)return res.status(404).json({erro:"Empréstimo não encontrado."});
  const x=emprestimos[i];if(x.status!=="devolvido"){const b=livros.find(b=>b.id===x.livroId);if(b)b.disponivel=true}
  emprestimos.splice(i,1);res.status(204).end();
});

function validDate(value){
  if(typeof value!=="string"||!/^\\d{4}-\\d{2}-\\d{2}$/.test(value))return false;
  const d=new Date(value+"T00:00:00Z");
  return !Number.isNaN(d.getTime())&&d.toISOString().slice(0,10)===value;
}

// JSON inválido e rota inexistente
app.use((err,req,res,next)=>{
  if(err instanceof SyntaxError&&err.status===400)return res.status(400).json({erro:"JSON inválido."});
  console.error(err);res.status(500).json({erro:"Erro interno do servidor."});
});
app.use((req,res)=>res.status(404).json({erro:"Rota não encontrada."}));

const PORT=process.env.PORT||3000;
app.listen(PORT,()=>console.log(`Biblioteca disponível em http://localhost:${PORT}`));
