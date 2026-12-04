//Implemente um listener no campo de CEP
const cepInput = document.getElementById('cep');
cepInput.addEventListener('blur', () => {
    const cep = cepInput.value.replace(/\D/g, ''); // Remove caracteres não numéricos
    //Se diferente de 8, dispare um alert informando que o CEP é inválido
    if (!(cep.length === 8)) {
        alert('CEP inválido!');
        console.log('CEP inválido!'); // Exibe mensagem de erro no console
    } else {
        //Verifica se a conexao com viCEP esta funcionando, caso contrario, dispare um alert informando que a API do ViaCEP não está respondendo
        if (!navigator.onLine) {
            alert('A API do ViaCEP não está respondendo!');
            console.log('A API do ViaCEP não está respondendo!');
        } else {
            //Dispare uma requisição Fetch para a API do ViaCEP
            fetch(`https://viacep.com.br/ws/${cep}/json/`)
                .then(response => response.json())
                .then(data => {
                    //Preencha automaticamente os campos de endereço com os dados retornados pela API
                    document.getElementById('logradouro').value = data.logradouro;
                    document.getElementById('bairro').value = data.bairro;
                    document.getElementById('complemento').value = data.complemento;
                    document.getElementById('cidade').value = data.localidade;
                    document.getElementById('uf').value = data.uf;
                    console.log(data); // Exibe os dados retornados no console
                });
        }
    }
});
// Definir botao de submit para o formulário
const btnViewer = document.getElementById('cadastrar-btn');
//Salve os dados preenchidos no formulário no Web Storage API (localStorage) conforme o usuário digita ou submete
btnViewer.addEventListener('click', (e) => {
    e.preventDefault();
    //Obtenha os valores dos campos do formulário
    const cep = document.getElementById('cep').value;
    console.log('CEP:', cep); // Exibe o valor do CEP no console
    const logradouro = document.getElementById('logradouro').value;
    console.log('Logradouro:', logradouro); // Exibe o valor do logradouro no console
    const complemento = document.getElementById('complemento').value;
    console.log('Complemento:', complemento); // Exibe o valor do complemento no console
    const bairro = document.getElementById('bairro').value;
    console.log('Bairro:', bairro); // Exibe o valor do bairro no console
    const cidade = document.getElementById('cidade').value;
    console.log('Cidade:', cidade); // Exibe o valor da cidade no console
    const uf = document.getElementById('uf').value;
    console.log('UF:', uf); // Exibe o valor da UF no console
    console.log('Dados salvos no localStorage.'); // Exibe mensagem de confirmação no console
    //Armazena os dados no localStorage
    localStorage.setItem('cep', cep);
    localStorage.setItem('logradouro', logradouro);
    localStorage.setItem('complemento', complemento);
    localStorage.setItem('bairro', bairro);
    localStorage.setItem('cidade', cidade);
    localStorage.setItem('uf', uf);
    //Imprimir resultados do formulario em tela, abaixo do formulário, quando o usuário clicar no botão de submit
    document.getElementById('info-logradouro').textContent = localStorage.getItem('logradouro') || '';
    document.getElementById('info-complemento').textContent = localStorage.getItem('complemento') || '';
    document.getElementById('info-bairro').textContent = localStorage.getItem('bairro') || '';
    document.getElementById('info-cidade').textContent = localStorage.getItem('cidade') || '';
    document.getElementById('info-uf').textContent = localStorage.getItem('uf') || '';
    console.log('Dados exibidos em tela.'); // Exibe mensagem de confirmação no console
});
//Ao carregar a página, leia os dados salvos no Web Storage e restaure-os nos campos do formulário
window.addEventListener('load', () => {
    document.getElementById('cep').value = localStorage.getItem('cep') || '';
    document.getElementById('logradouro').value = localStorage.getItem('logradouro') || '';
    document.getElementById('complemento').value = localStorage.getItem('complemento') || '';
    document.getElementById('bairro').value = localStorage.getItem('bairro') || '';
    document.getElementById('cidade').value = localStorage.getItem('cidade') || '';
    document.getElementById('uf').value = localStorage.getItem('uf') || '';
    //Imprimir resultados do formulario em tela, abaixo do formulário, quando o usuário clicar no botão de submit
    document.getElementById('info-logradouro').textContent = localStorage.getItem('logradouro') || '';
    document.getElementById('info-complemento').textContent = localStorage.getItem('complemento') || '';
    document.getElementById('info-bairro').textContent = localStorage.getItem('bairro') || '';
    document.getElementById('info-cidade').textContent = localStorage.getItem('cidade') || '';
    document.getElementById('info-uf').textContent = localStorage.getItem('uf') || '';
});
