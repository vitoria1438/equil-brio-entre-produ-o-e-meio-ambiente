// Espera o documento carregar
document.addEventListener('DOMContentLoaded', () => {
    
    // Seleciona os elementos
    const botao = document.getElementById('btnInterativo');
    const mensagem = document.getElementById('mensagemOculta');

    // Adiciona o evento de clique
    botao.addEventListener('click', () => {
        // Efeito: Mostra/Esconde o texto do slide 1
        mensagem.classList.toggle('show');
        
        // Efeito extra: Muda a cor do botão ao clicar
        if (mensagem.classList.contains('show')) {
            botao.style.backgroundColor = '#4a4a4a'; // Cinza ao abrir
            botao.innerText = 'Fechar reflexão';
        } else {
            botao.style.backgroundColor = '#ff4d4d'; // Volta para Vermelho
            botao.innerText = 'Por que falar disso agora?';
        }
    });
});