/* =========================================================
   CONECTA VOLUNTÁRIO – Plataforma de divulgação de
   oportunidades de voluntariado
   Tecnologias: HTML + CSS + JavaScript puro
   Armazenamento: LocalStorage do navegador
   ========================================================= */

/* ---------- CLASSES (iguais ao Diagrama de Classes) ---------- */

class Instituicao {
  constructor(nome, cidade, telefone, email, senha) {
    this.id = gerarId();
    this.nome = nome;
    this.cidade = cidade;
    this.telefone = telefone;
    this.email = email;
    this.senha = senha;
  }
}

class Oportunidade {
  constructor(dados, instituicaoId) {
    this.id = gerarId();
    this.instituicaoId = instituicaoId;
    this.titulo = dados.titulo;
    this.descricao = dados.descricao;
    this.categoria = dados.categoria;
    this.cidade = dados.cidade;
    this.modalidade = dados.modalidade; // Presencial ou Remoto
    this.data = dados.data;
    this.cargaHoraria = dados.cargaHoraria;
    this.vagas = Number(dados.vagas);
    this.requisitos = dados.requisitos;
  }
}

class Inscricao {
  constructor(oportunidadeId, nome, email, telefone, mensagem) {
    this.id = gerarId();
    this.oportunidadeId = oportunidadeId;
    this.nome = nome;
    this.email = email;
    this.telefone = telefone;
    this.mensagem = mensagem;
    this.dataInscricao = new Date().toISOString();
  }
}

/* ---------- "BANCO DE DADOS" (LocalStorage) ---------- */

const memoria = {}; // reserva caso o navegador bloqueie o LocalStorage

const Banco = {
  ler(tabela) {
    try {
      return JSON.parse(localStorage.getItem("cv_" + tabela)) || [];
    } catch (e) {
      return memoria[tabela] || [];
    }
  },
  salvar(tabela, lista) {
    try {
      localStorage.setItem("cv_" + tabela, JSON.stringify(lista));
    } catch (e) {
      memoria[tabela] = lista;
    }
  }
};

const CATEGORIAS = ["Animais", "Educação", "Saúde", "Meio Ambiente", "Assistência Social", "Idosos", "Crianças", "Cultura e Esporte"];

let instituicaoLogada = null;

/* ---------- FUNÇÕES AUXILIARES ---------- */

function gerarId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}

function formatarData(data) {
  if (!data) return "A combinar";
  const [ano, mes, dia] = data.split("-");
  return `${dia}/${mes}/${ano}`;
}

function textoSeguro(texto) {
  const div = document.createElement("div");
  div.textContent = texto ?? "";
  return div.innerHTML;
}

function mostrarAviso(mensagem) {
  const aviso = document.getElementById("aviso");
  aviso.textContent = mensagem;
  aviso.classList.add("mostrar");
  setTimeout(() => aviso.classList.remove("mostrar"), 2800);
}

function mostrarTela(nome) {
  document.querySelectorAll(".tela").forEach(t => t.classList.remove("ativa"));
  document.getElementById("tela-" + nome).classList.add("ativa");
  window.scrollTo(0, 0);
  if (nome === "inicio") listarOportunidades();
  if (nome === "painel") listarPainel();
}

function abrirModal(html) {
  document.getElementById("modalConteudo").innerHTML = html;
  document.getElementById("modal").classList.add("aberto");
}

function fecharModal() {
  document.getElementById("modal").classList.remove("aberto");
}

function buscarInstituicao(id) {
  return Banco.ler("instituicoes").find(i => i.id === id);
}

function contarInscritos(oportunidadeId) {
  return Banco.ler("inscricoes").filter(i => i.oportunidadeId === oportunidadeId).length;
}

/* ---------- DADOS DE EXEMPLO (primeiro acesso) ---------- */

function carregarDadosExemplo() {
  if (Banco.ler("instituicoes").length > 0) return;

  const abrigo = new Instituicao("Amigos do Abrigo", "São Lourenço", "(35) 99999-0001", "contato@amigosdoabrigo.org", "123456");
  const lar = new Instituicao("Lar dos Idosos Esperança", "Caxambu", "(35) 99999-0002", "lar@esperanca.org", "123456");
  const reforco = new Instituicao("Projeto Aprender Mais", "Pouso Alto", "(35) 99999-0003", "aprender@mais.org", "123456");

  const ops = [
    new Oportunidade({ titulo: "Passeio e cuidados com cães", categoria: "Animais", cidade: "São Lourenço", modalidade: "Presencial", data: "2026-12-12", cargaHoraria: "3h aos sábados", vagas: 8, descricao: "Ajude a passear, dar banho e alimentar os cães do abrigo. Atividade ideal para quem ama animais.", requisitos: "Maior de 16 anos. Usar roupa confortável." }, abrigo.id),
    new Oportunidade({ titulo: "Feira de adoção de Natal", categoria: "Animais", cidade: "São Lourenço", modalidade: "Presencial", data: "2026-12-19", cargaHoraria: "4h", vagas: 10, descricao: "Apoio na organização da feira de adoção: recepção, cadastro de adotantes e cuidado com os animais.", requisitos: "Boa comunicação." }, abrigo.id),
    new Oportunidade({ titulo: "Divulgação nas redes sociais", categoria: "Animais", cidade: "São Lourenço", modalidade: "Remoto", data: "", cargaHoraria: "2h por semana", vagas: 2, descricao: "Criar posts e artes para divulgar animais para adoção no Instagram do abrigo.", requisitos: "Noções de Canva ou design." }, abrigo.id),
    new Oportunidade({ titulo: "Tarde de leitura com idosos", categoria: "Idosos", cidade: "Caxambu", modalidade: "Presencial", data: "2026-12-05", cargaHoraria: "2h quinzenais", vagas: 6, descricao: "Leitura de livros e jornais, conversas e jogos de tabuleiro com os moradores do lar.", requisitos: "Paciência e carinho." }, lar.id),
    new Oportunidade({ titulo: "Aulas de reforço de matemática", categoria: "Educação", cidade: "Pouso Alto", modalidade: "Presencial", data: "2026-12-08", cargaHoraria: "2h por semana", vagas: 4, descricao: "Reforço escolar para alunos do ensino fundamental com dificuldade em matemática.", requisitos: "Ensino médio completo." }, reforco.id),
    new Oportunidade({ titulo: "Mentoria online em informática", categoria: "Educação", cidade: "Pouso Alto", modalidade: "Remoto", data: "", cargaHoraria: "1h por semana", vagas: 5, descricao: "Ensinar o básico de computador, internet e segurança digital para jovens por videochamada.", requisitos: "Conhecimentos de informática e internet estável." }, reforco.id)
  ];

  Banco.salvar("instituicoes", [abrigo, lar, reforco]);
  Banco.salvar("oportunidades", ops);
  Banco.salvar("inscricoes", []);
}

/* ---------- TELA INICIAL: LISTAGEM E FILTROS ---------- */

function preencherFiltros() {
  const selCategoria = document.getElementById("filtroCategoria");
  CATEGORIAS.forEach(c => selCategoria.innerHTML += `<option>${c}</option>`);
  atualizarFiltroCidades();
}

function atualizarFiltroCidades() {
  const sel = document.getElementById("filtroCidade");
  const atual = sel.value;
  const cidades = [...new Set(Banco.ler("oportunidades").map(o => o.cidade))].sort();
  sel.innerHTML = `<option value="">Todas as cidades</option>` +
    cidades.map(c => `<option ${c === atual ? "selected" : ""}>${textoSeguro(c)}</option>`).join("");
}

function listarOportunidades() {
  const busca = document.getElementById("filtroBusca").value.toLowerCase();
  const categoria = document.getElementById("filtroCategoria").value;
  const cidade = document.getElementById("filtroCidade").value;
  const modalidade = document.getElementById("filtroModalidade").value;

  const lista = Banco.ler("oportunidades").filter(o => {
    const inst = buscarInstituicao(o.instituicaoId);
    const texto = (o.titulo + " " + (inst ? inst.nome : "")).toLowerCase();
    return texto.includes(busca)
      && (!categoria || o.categoria === categoria)
      && (!cidade || o.cidade === cidade)
      && (!modalidade || o.modalidade === modalidade);
  });

  document.getElementById("contador").textContent =
    lista.length === 1 ? "1 oportunidade encontrada" : `${lista.length} oportunidades encontradas`;

  const area = document.getElementById("listaOportunidades");
  if (lista.length === 0) {
    area.innerHTML = `<div class="vazio">Nenhuma oportunidade encontrada com esses filtros.</div>`;
    return;
  }

  area.innerHTML = lista.map(o => {
    const inst = buscarInstituicao(o.instituicaoId);
    const restantes = o.vagas - contarInscritos(o.id);
    return `
      <div class="cartao oportunidade">
        <div class="etiquetas">
          <span class="etiqueta">${textoSeguro(o.categoria)}</span>
          <span class="etiqueta laranja">${textoSeguro(o.modalidade)}</span>
        </div>
        <h3>${textoSeguro(o.titulo)}</h3>
        <span class="instituicao">${textoSeguro(inst ? inst.nome : "")}</span>
        <p class="descricao-curta">${textoSeguro(o.descricao.slice(0, 110))}${o.descricao.length > 110 ? "..." : ""}</p>
        <div class="rodape-cartao">
          <span>📍 ${textoSeguro(o.cidade)} · ${restantes > 0 ? restantes + " vaga(s)" : "Vagas esgotadas"}</span>
          <button class="botao botao-pequeno" onclick="verDetalhes('${o.id}')">Ver mais</button>
        </div>
      </div>`;
  }).join("");
}

/* ---------- DETALHES E INSCRIÇÃO DO VOLUNTÁRIO ---------- */

function verDetalhes(id) {
  const o = Banco.ler("oportunidades").find(op => op.id === id);
  const inst = buscarInstituicao(o.instituicaoId);
  const restantes = o.vagas - contarInscritos(o.id);

  abrirModal(`
    <div class="etiquetas"><span class="etiqueta">${textoSeguro(o.categoria)}</span><span class="etiqueta laranja">${textoSeguro(o.modalidade)}</span></div>
    <h2 style="margin-top:10px">${textoSeguro(o.titulo)}</h2>
    <span class="instituicao">${textoSeguro(inst.nome)}</span>
    <p style="margin-top:12px">${textoSeguro(o.descricao)}</p>
    <ul class="info-lista">
      <li>📍 <b>Cidade:</b> ${textoSeguro(o.cidade)}</li>
      <li>📅 <b>Data:</b> ${formatarData(o.data)}</li>
      <li>⏱️ <b>Carga horária:</b> ${textoSeguro(o.cargaHoraria)}</li>
      <li>👥 <b>Vagas restantes:</b> ${Math.max(restantes, 0)} de ${o.vagas}</li>
      <li>✅ <b>Requisitos:</b> ${textoSeguro(o.requisitos || "Nenhum")}</li>
      <li>📞 <b>Contato:</b> ${textoSeguro(inst.telefone)} · ${textoSeguro(inst.email)}</li>
    </ul>
    ${restantes > 0 ? `
      <h3>Quero ser voluntário</h3>
      <form onsubmit="inscrever(event, '${o.id}')">
        <label>Nome completo<input id="insNome" required></label>
        <div class="linha-dupla">
          <label>E-mail<input type="email" id="insEmail" required></label>
          <label>Telefone<input id="insTelefone" required></label>
        </div>
        <label>Mensagem (opcional)<textarea id="insMensagem" rows="2"></textarea></label>
        <button class="botao" type="submit">Enviar inscrição</button>
      </form>` : `<p class="cinza"><b>As vagas desta oportunidade estão esgotadas.</b></p>`}
  `);
}

function inscrever(evento, oportunidadeId) {
  evento.preventDefault();
  const email = document.getElementById("insEmail").value.trim().toLowerCase();
  const inscricoes = Banco.ler("inscricoes");

  const jaInscrito = inscricoes.some(i => i.oportunidadeId === oportunidadeId && i.email === email);
  if (jaInscrito) {
    mostrarAviso("Você já se inscreveu nesta oportunidade.");
    return;
  }

  inscricoes.push(new Inscricao(
    oportunidadeId,
    document.getElementById("insNome").value.trim(),
    email,
    document.getElementById("insTelefone").value.trim(),
    document.getElementById("insMensagem").value.trim()
  ));
  Banco.salvar("inscricoes", inscricoes);

  fecharModal();
  listarOportunidades();
  mostrarAviso("Inscrição enviada! A instituição entrará em contato. 💚");
}

/* ---------- LOGIN E CADASTRO DA INSTITUIÇÃO ---------- */

function abrirAreaInstituicao() {
  mostrarTela(instituicaoLogada ? "painel" : "login");
}

function fazerLogin(evento) {
  evento.preventDefault();
  const email = document.getElementById("loginEmail").value.trim().toLowerCase();
  const senha = document.getElementById("loginSenha").value;
  const inst = Banco.ler("instituicoes").find(i => i.email.toLowerCase() === email && i.senha === senha);

  if (!inst) {
    mostrarAviso("E-mail ou senha incorretos.");
    return;
  }
  instituicaoLogada = inst;
  evento.target.reset();
  mostrarTela("painel");
  mostrarAviso("Bem-vindo(a), " + inst.nome + "!");
}

function cadastrarInstituicao(evento) {
  evento.preventDefault();
  const email = document.getElementById("cadEmail").value.trim().toLowerCase();
  const instituicoes = Banco.ler("instituicoes");

  if (instituicoes.some(i => i.email.toLowerCase() === email)) {
    mostrarAviso("Já existe uma instituição com esse e-mail.");
    return;
  }

  const nova = new Instituicao(
    document.getElementById("cadNome").value.trim(),
    document.getElementById("cadCidade").value.trim(),
    document.getElementById("cadTelefone").value.trim(),
    email,
    document.getElementById("cadSenha").value
  );
  instituicoes.push(nova);
  Banco.salvar("instituicoes", instituicoes);

  instituicaoLogada = nova;
  evento.target.reset();
  mostrarTela("painel");
  mostrarAviso("Instituição cadastrada com sucesso!");
}

function sair() {
  instituicaoLogada = null;
  mostrarTela("inicio");
}

/* ---------- PAINEL DA INSTITUIÇÃO (CRUD) ---------- */

function listarPainel() {
  document.getElementById("painelTitulo").textContent = instituicaoLogada.nome;
  const minhas = Banco.ler("oportunidades").filter(o => o.instituicaoId === instituicaoLogada.id);
  const area = document.getElementById("listaPainel");

  if (minhas.length === 0) {
    area.innerHTML = `<div class="cartao vazio">Você ainda não publicou nenhuma oportunidade.<br>Clique em <b>+ Nova oportunidade</b> para começar.</div>`;
    return;
  }

  area.innerHTML = minhas.map(o => `
    <div class="cartao item-painel">
      <div>
        <h3>${textoSeguro(o.titulo)}</h3>
        <div class="etiquetas">
          <span class="etiqueta">${textoSeguro(o.categoria)}</span>
          <span class="etiqueta laranja">${textoSeguro(o.modalidade)}</span>
          <span class="etiqueta cinza-tag">${contarInscritos(o.id)} de ${o.vagas} inscritos</span>
        </div>
      </div>
      <div class="acoes">
        <button class="botao botao-claro botao-pequeno" onclick="verInscritos('${o.id}')">Inscritos</button>
        <button class="botao botao-claro botao-pequeno" onclick="abrirFormularioOportunidade('${o.id}')">Editar</button>
        <button class="botao botao-perigo botao-pequeno" onclick="excluirOportunidade('${o.id}')">Excluir</button>
      </div>
    </div>`).join("");
}

function abrirFormularioOportunidade(id) {
  const o = id ? Banco.ler("oportunidades").find(op => op.id === id) : {};
  const opcoes = CATEGORIAS.map(c => `<option ${o.categoria === c ? "selected" : ""}>${c}</option>`).join("");

  abrirModal(`
    <h2>${id ? "Editar oportunidade" : "Nova oportunidade"}</h2>
    <form onsubmit="salvarOportunidade(event, '${id || ""}')" style="margin-top:14px">
      <label>Título<input id="opTitulo" value="${textoSeguro(o.titulo || "")}" required></label>
      <label>Descrição<textarea id="opDescricao" rows="3" required>${textoSeguro(o.descricao || "")}</textarea></label>
      <div class="linha-dupla">
        <label>Categoria<select id="opCategoria">${opcoes}</select></label>
        <label>Modalidade<select id="opModalidade">
          <option ${o.modalidade === "Presencial" ? "selected" : ""}>Presencial</option>
          <option ${o.modalidade === "Remoto" ? "selected" : ""}>Remoto</option>
        </select></label>
      </div>
      <div class="linha-dupla">
        <label>Cidade<input id="opCidade" value="${textoSeguro(o.cidade || instituicaoLogada.cidade)}" required></label>
        <label>Data (opcional)<input type="date" id="opData" value="${o.data || ""}"></label>
      </div>
      <div class="linha-dupla">
        <label>Carga horária<input id="opCarga" value="${textoSeguro(o.cargaHoraria || "")}" placeholder="Ex: 2h por semana" required></label>
        <label>Número de vagas<input type="number" id="opVagas" min="1" value="${o.vagas || 1}" required></label>
      </div>
      <label>Requisitos (opcional)<input id="opRequisitos" value="${textoSeguro(o.requisitos || "")}"></label>
      <button class="botao" type="submit">Salvar</button>
    </form>
  `);
}

function salvarOportunidade(evento, id) {
  evento.preventDefault();
  const dados = {
    titulo: document.getElementById("opTitulo").value.trim(),
    descricao: document.getElementById("opDescricao").value.trim(),
    categoria: document.getElementById("opCategoria").value,
    modalidade: document.getElementById("opModalidade").value,
    cidade: document.getElementById("opCidade").value.trim(),
    data: document.getElementById("opData").value,
    cargaHoraria: document.getElementById("opCarga").value.trim(),
    vagas: document.getElementById("opVagas").value,
    requisitos: document.getElementById("opRequisitos").value.trim()
  };

  const lista = Banco.ler("oportunidades");
  if (id) {
    const indice = lista.findIndex(o => o.id === id);
    lista[indice] = { ...lista[indice], ...dados, vagas: Number(dados.vagas) };
    mostrarAviso("Oportunidade atualizada!");
  } else {
    lista.push(new Oportunidade(dados, instituicaoLogada.id));
    mostrarAviso("Oportunidade publicada!");
  }
  Banco.salvar("oportunidades", lista);

  fecharModal();
  atualizarFiltroCidades();
  listarPainel();
}

function excluirOportunidade(id) {
  abrirModal(`
    <h2>Excluir oportunidade?</h2>
    <p class="cinza" style="margin:10px 0 18px">Essa ação também apaga as inscrições recebidas e não pode ser desfeita.</p>
    <div class="acoes">
      <button class="botao botao-perigo" onclick="confirmarExclusao('${id}')">Sim, excluir</button>
      <button class="botao botao-claro" onclick="fecharModal()">Cancelar</button>
    </div>
  `);
}

function confirmarExclusao(id) {
  fecharModal();
  Banco.salvar("oportunidades", Banco.ler("oportunidades").filter(o => o.id !== id));
  Banco.salvar("inscricoes", Banco.ler("inscricoes").filter(i => i.oportunidadeId !== id));
  atualizarFiltroCidades();
  listarPainel();
  mostrarAviso("Oportunidade excluída.");
}

function verInscritos(id) {
  const o = Banco.ler("oportunidades").find(op => op.id === id);
  const inscritos = Banco.ler("inscricoes").filter(i => i.oportunidadeId === id);

  abrirModal(`
    <h2>Inscritos</h2>
    <p class="cinza">${textoSeguro(o.titulo)} · ${inscritos.length} de ${o.vagas} vagas preenchidas</p>
    <div style="margin-top:16px; overflow-x:auto">
      ${inscritos.length === 0 ? `<p class="cinza">Ainda não há inscritos.</p>` : `
      <table>
        <tr><th>Nome</th><th>E-mail</th><th>Telefone</th><th>Mensagem</th></tr>
        ${inscritos.map(i => `<tr>
          <td>${textoSeguro(i.nome)}</td><td>${textoSeguro(i.email)}</td>
          <td>${textoSeguro(i.telefone)}</td><td>${textoSeguro(i.mensagem || "-")}</td></tr>`).join("")}
      </table>`}
    </div>
  `);
}

/* ---------- INICIALIZAÇÃO ---------- */

carregarDadosExemplo();
preencherFiltros();
listarOportunidades();
