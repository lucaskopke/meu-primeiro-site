// Capturando os elementos da tela para o JavaScript controlar
const botaoTema = document.getElementById('botaoTema');
const botaoSucesso = document.getElementById('botaoSucesso');
const mensagemOculta = document.getElementById('mensagemOculta');

// 1. Função para mudar a cor de fundo (Liga/Desliga o Modo Claro)
botaoTema.addEventListener('click', () => {
    document.body.classList.toggle('modo-claro');
});

// 2. Função para revelar a mensagem secreta
botaoSucesso.addEventListener('click', () => {
    mensagemOculta.className = 'mostrando';
});
