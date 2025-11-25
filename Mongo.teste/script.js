const API_URL = 'http://localhost:8080/api/produtos';

let produtoParaRemover = null;

// Carrega produtos ao abrir a página
document.addEventListener('DOMContentLoaded', () => {
    if (window.location.pathname.includes('index.html') || window.location.pathname.endsWith('/')) {
        carregarProdutos();
        configurarEventos();
    }
});

// Configura eventos de botões
function configurarEventos() {
    const searchBtn = document.getElementById('searchBtn');
    const refreshBtn = document.getElementById('refreshBtn');
    const searchInput = document.getElementById('searchInput');
    const confirmBtn = document.getElementById('confirmBtn');
    const cancelBtn = document.getElementById('cancelBtn');

    if (searchBtn) searchBtn.addEventListener('click', buscarProduto);
    if (refreshBtn) refreshBtn.addEventListener('click', carregarProdutos);
    if (searchInput) searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') buscarProduto();
    });
    if (confirmBtn) confirmBtn.addEventListener('click', confirmarRemocao);
    if (cancelBtn) cancelBtn.addEventListener('click', fecharModal);
}

// Carrega todos os produtos
async function carregarProdutos() {
    const tbody = document.getElementById('tbody');
    const loading = document.getElementById('loading');
    const error = document.getElementById('error');
    const emptyState = document.getElementById('emptyState');
    const table = document.getElementById('produtosTable');

    mostrar(loading);
    esconder(error);
    esconder(emptyState);
    esconder(table);

    try {
        const response = await fetch(API_URL);
        if (!response.ok) throw new Error('Erro ao buscar produtos');

        const produtos = await response.json();
        esconder(loading);

        if (produtos.length === 0) {
            mostrar(emptyState);
            tbody.innerHTML = '';
        } else {
            tbody.innerHTML = produtos.map(produto => `
                <tr>
                    <td>${produto.nome}</td>
                    <td>R$ ${produto.preco.toFixed(2)}</td>
                    <td>${produto.quantidade}</td>
                    <td>
                        <button class="btn-action btn-edit" onclick="editarProduto('${produto.id}')">Editar</button>
                        <button class="btn-action btn-delete" onclick="abrirModalRemocao('${produto.id}', '${produto.nome}')">Excluir</button>
                    </td>
                </tr>
            `).join('');
            mostrar(table);
            esconder(emptyState);
        }
    } catch (err) {
        esconder(loading);
        mostrar(error);
        document.getElementById('errorMessage').textContent = 'Erro ao conectar com o servidor. Verifique se o back-end está rodando em http://localhost:8080';
        console.error('Erro:', err);
    }
}

// Busca um produto
async function buscarProduto() {
    const searchInput = document.getElementById('searchInput');
    const nome = searchInput.value.trim();

    if (!nome) {
        carregarProdutos();
        return;
    }

    const tbody = document.getElementById('tbody');
    const loading = document.getElementById('loading');
    const error = document.getElementById('error');
    const emptyState = document.getElementById('emptyState');
    const table = document.getElementById('produtosTable');

    mostrar(loading);
    esconder(error);
    esconder(emptyState);
    esconder(table);

    try {
        const response = await fetch(API_URL);
        if (!response.ok) throw new Error('Erro ao buscar produtos');

        let produtos = await response.json();
        
        // Filtra produtos por nome (case-insensitive)
        produtos = produtos.filter(p => 
            p.nome.toLowerCase().includes(nome.toLowerCase())
        );

        esconder(loading);

        if (produtos.length === 0) {
            emptyState.querySelector('p').textContent = '🔍 Nenhum produto encontrado com esse nome';
            mostrar(emptyState);
        } else {
            tbody.innerHTML = produtos.map(produto => `
                <tr>
                    <td>${produto.nome}</td>
                    <td>R$ ${produto.preco.toFixed(2)}</td>
                    <td>${produto.quantidade}</td>
                    <td>
                        <button class="btn-action btn-edit" onclick="editarProduto('${produto.id}')">Editar</button>
                        <button class="btn-action btn-delete" onclick="abrirModalRemocao('${produto.id}', '${produto.nome}')">Excluir</button>
                    </td>
                </tr>
            `).join('');
            mostrar(table);
        }
    } catch (err) {
        esconder(loading);
        mostrar(error);
        document.getElementById('errorMessage').textContent = 'Erro ao buscar produtos';
        console.error('Erro:', err);
    }
}

// Abre modal de remoção
function abrirModalRemocao(id, nome) {
    produtoParaRemover = { id, nome };
    const modal = document.getElementById('modal');
    const modalMessage = document.getElementById('modalMessage');
    
    modalMessage.textContent = `Tem certeza que deseja remover o produto "${nome}"?`;
    mostrar(modal);
}

// Fecha modal
function fecharModal() {
    const modal = document.getElementById('modal');
    esconder(modal);
    produtoParaRemover = null;
}

// Confirma remoção
async function confirmarRemocao() {
    if (!produtoParaRemover) return;

    const { id, nome } = produtoParaRemover;
    fecharModal();

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'DELETE'
        });

        if (!response.ok) throw new Error('Erro ao remover produto');

        carregarProdutos();
    } catch (err) {
        console.error('Erro:', err);
        alert('Erro ao remover produto');
    }
}

// Função placeholder para editar
function editarProduto(id) {
    alert('Funcionalidade de edição em desenvolvimento');
}

// Utilitários
function mostrar(elemento) {
    if (elemento) elemento.style.display = 'block';
}

function esconder(elemento) {
    if (elemento) elemento.style.display = 'none';
}