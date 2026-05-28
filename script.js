// Aguarda o carregamento do DOM
document.addEventListener('DOMContentLoaded', () => {

    // 1. Gerador de Dicas Sustentáveis Dinâmico
    const dicas = [
        "Rotação de Culturas: Alterne as espécies plantadas para manter o solo fértil e quebrar ciclos de pragas sem usar químicos.",
        "Captação de Água da Chuva: Instale sistemas para armazenar água pluvial e utilize na irrigação nos períodos de estiagem.",
        "Adubação Orgânica: Utilize compostagem de restos de alimentos e esterco curtido para nutrir a terra naturalmente.",
        "Controle Biológico: Incentive a presença de predadores naturais (como joaninhas e pássaros) para combater insetos nocivos.",
        "Agrofloresta: Consorcie árvores nativas com plantações agrícolas para proteger o solo e aumentar a biodiversidade.",
        "Irrigação por Gotejamento: Direcione a água diretamente para a raiz da planta, evitando o desperdício por evaporação."
    ];

    const btnDica = document.getElementById('btn-dica');
    const caixaDica = document.getElementById('caixa-dica');

    btnDica.addEventListener('click', () => {
        // Escolhe uma dica aleatória da lista
        const indiceAleatorio = Math.floor(Math.random() * dicas.length);
        
        // Adiciona um efeito simples de transição mudando o texto
        caixaDica.style.opacity = 0;
        setTimeout(() => {
            caixaDica.innerHTML = `<strong>Dica do dia:</strong> ${dicas[indiceAleatorio]}`;
            caixaDica.style.opacity = 1;
        }, 200);
    });


    // 2. Manipulação do Formulário de Contato
    const formulario = document.getElementById('contact-form');
    
    formulario.addEventListener('submit', (evento) => {
        evento.preventDefault(); // Impede o recarregamento da página

        // Captura os dados inseridos
        const nome = document.getElementById('name').value;
        const email = document.getElementById('email').value;

        // Simulação de envio bem-sucedido
        alert(`Obrigado pelo contato, ${nome}! Nossa equipe focada em sustentabilidade responderá ao e-mail ${email} em breve.`);
        
        // Limpa o formulário
        formulario.reset();
    });


    // 3. Menu Responsivo Alerta (Simples)
    const menuToggle = document.getElementById('mobile-menu');
    menuToggle.addEventListener('click', () => {
        alert("Em uma aplicação real, aqui expandiríamos as opções de navegação lateral ou superior!");
    });
});