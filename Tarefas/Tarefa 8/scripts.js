//URL da API que será utilizada para criar, listar e excluir usuários. visto que CrudCrud esta indisponivel, foi utilizado o MockAPI para simular a API.
const API_URL = 'https://6b2017d91cafc5cf6f048a3f.mockapi.io/userAccounts';

// Centraliza as requisições e trata respostas HTTP com erro.
async function requestJson(url, options = {}) {
    const response = await fetch(url, options);

    if (!response.ok) {
        throw new Error(`Erro HTTP: ${response.status}`);
    }

    const body = await response.text();

    if (!body) return null;

    try {
        return JSON.parse(body);
    } catch {
        return body;
    }
}

// Coleta os dados do formulário e cria uma nova conta.
async function accountCreation(event) {
    event.preventDefault(); // Impede o envio do formulário para que possamos tratar os dados manualmente.

    const form = event.currentTarget;
    const name = form.elements.username.value.trim();
    const email = form.elements.email.value.trim();
    const password = form.elements.password.value;

    if (!name || !email || password.length < 6) {
        alert('Preencha os dados corretamente. A senha deve ter pelo menos 6 caracteres.');
        return;
    }

    try {
        // POST: envia somente os dados públicos do usuário para a API.
        // A senha é validada no formulário, mas não é enviada em texto puro.
        await requestJson(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, email })
        });

        form.reset();
        alert('Conta criada com sucesso! Clique em “Atualizar lista” para visualizar o usuário.');
    } catch (error) {
        console.error('Erro ao enviar dados para a API:', error);
        alert('Não foi possível criar a conta. Tente novamente.');
    }
}

// Aceita os formatos mais comuns de resposta de APIs que retornam listas.
function normalizeUsers(payload) {
    if (Array.isArray(payload)) return payload;
    if (Array.isArray(payload?.users)) return payload.users;
    if (Array.isArray(payload?.data)) return payload.data;
    return payload && typeof payload === 'object' ? [payload] : [];
}

// Retorna somente identificadores estáveis para operações de exclusão.
function getUserIdentifier(user) {
    return user.id ?? user._id ?? null;
}

// Renderiza todos os usuários sem exibir informações sensíveis, como a senha.
function renderUserList(users) {
    const userList = document.getElementById('userList');
    const userCount = document.getElementById('userCount');

    userList.replaceChildren();
    userCount.textContent = `${users.length} ${users.length === 1 ? 'usuário' : 'usuários'}`;

    if (users.length === 0) {
        const emptyState = document.createElement('p');
        emptyState.className = 'empty-state';
        emptyState.textContent = 'Nenhum usuário cadastrado.';
        userList.appendChild(emptyState);
        return;
    }

    users.forEach((user) => {
        const record = document.createElement('article');
        const content = document.createElement('div');
        const name = document.createElement('strong');
        const email = document.createElement('span');
        const deleteButton = document.createElement('button');
        const identifier = getUserIdentifier(user);
        // Adiciona classes e atributos para facilitar na estilizacao.
        record.className = 'user-record';
        content.className = 'user-record-content';
        name.textContent = user.name ?? user.username ?? 'Usuário sem nome';
        email.textContent = user.email ?? 'E-mail não informado';
        deleteButton.type = 'button';
        deleteButton.className = 'delete-user';
        deleteButton.textContent = 'Excluir';
        deleteButton.disabled = !identifier;
        deleteButton.title = identifier ? 'Excluir usuário' : 'Usuário sem ID';
        deleteButton.addEventListener('click', () => deleteUser(user));
        // Adiciona os elementos ao DOM.
        content.append(name, email);
        record.append(content, deleteButton);
        userList.appendChild(record);
    });
}

// DELETE: remove um usuário usando exclusivamente o ID retornado pela API.
async function deleteUser(user) {
    const identifier = getUserIdentifier(user);

    if (!identifier) {
        alert('Não foi possível excluir este usuário porque a API não retornou um ID.');
        return;
    }

    const userName = user.name ?? user.username ?? user.email ?? 'este usuário';

    if (!confirm(`Deseja excluir ${userName}?`)) return;

    try {
        // DELETE: solicita a remoção do usuário na API.
        await requestJson(`${API_URL}/${encodeURIComponent(identifier)}`, {
            method: 'DELETE'
        });

        await listUsers();
    } catch (error) {
        console.error('Erro ao excluir usuário:', error);
        alert('Não foi possível excluir o usuário.');
    }
}

// GET: busca todos os usuários quando o botão é acionado e lista os resultados.
async function listUsers() {
    const userList = document.getElementById('userList');
    const userCount = document.getElementById('userCount');
    const showUsersButton = document.getElementById('show-users');

    userList.replaceChildren(Object.assign(document.createElement('p'), {
        className: 'empty-state',
        textContent: 'Carregando usuários...'
    }));
    userCount.textContent = 'Carregando...';
    showUsersButton.disabled = true;

    try {
        // GET: recupera a lista atualizada de usuários.
        const payload = await requestJson(API_URL);
        renderUserList(normalizeUsers(payload));
    } catch (error) {
        console.error('Erro ao listar usuários:', error);
        userCount.textContent = 'Não disponível';
        userList.replaceChildren(Object.assign(document.createElement('p'), {
            className: 'empty-state',
            textContent: 'Não foi possível carregar os usuários.'
        }));
    } finally {
        showUsersButton.disabled = false;
    }
}

// Inicializa os eventos depois que o HTML estiver disponível.
document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('accountForm');
    const showUsersButton = document.getElementById('show-users');

    form?.addEventListener('submit', accountCreation);
    showUsersButton?.addEventListener('click', listUsers);
});
