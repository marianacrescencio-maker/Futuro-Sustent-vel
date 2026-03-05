javascript
// ===== FUNÇÃO PARA O MENU HAMBURGUER =====
// Abre e fecha o menu no celular
function abrirMenu() {
    // Pega o elemento da lista do menu
    const menuLista = document.querySelector('.menu-lista');
    
    // Alterna a classe 'ativo' (se tiver, tira; se não tiver, coloca)
    menuLista.classList.toggle('ativo');
    
    // Pega os spans do menu hamburguer (os tracinhos)
    const hamburguer = document.querySelector('.menu-hamburguer');
    
    // Animação simples: rotaciona os tracinhos para formar um X
    hamburguer.classList.toggle('ativo');
}

// ===== FUNÇÃO PARA MUDAR COR DOS CARDS =====
// Esta é a interação legal que você pediu!
function mudarCorCard(card) {
    // 'card' é o elemento que foi clicado
    
    // Alterna a classe 'clicado' no card
    // Se já tem a classe, remove; se não tem, adiciona
    card.classList.toggle('clicado');
    
    // Exemplo: mostra uma mensagem no console (F12 para ver)
    console.log('Card clicado:', card.querySelector('h3').textContent);
    
    // Efeito extra: vibrar levemente (opcional)
    card.style.transform = 'scale(0.98)';
    setTimeout(() => {
        card.style.transform = '';
    }, 200);
}

// ===== ROLAGEM SUAVE AO CLICAR NO MENU =====
// Pega todos os links do menu que começam com #
document.querySelectorAll('.menu-link[href^="#"]').forEach(link => {
    link.addEventListener('click', function(e) {
        // Previne o comportamento padrão do link
        e.preventDefault();
        
        // Pega o destino do link (ex: #slide1)
        const destino = this.getAttribute('href');
        
        // Pega o elemento alvo
        const elemento = document.querySelector(destino);
        
        // Se o elemento existe, rola suavemente até ele
        if (elemento) {
            elemento.scrollIntoView({
                behavior: 'smooth',  // Rolagem suave
                block: 'start'       // Alinha no topo
            });
            
            // Se estiver no celular, fecha o menu após clicar
            const menuLista = document.querySelector('.menu-lista');
            if (menuLista.classList.contains('ativo')) {
                menuLista.classList.remove('ativo');
            }
        }
    });
});

// ===== ANIMAÇÃO QUANDO APARECE NA TELA =====
// Criando um observador para animar elementos quando aparecem
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        // Se o elemento está visível
        if (entry.isIntersecting) {
            // Adiciona classe de animação
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, {
    threshold: 0.1  // Ativa quando 10% do elemento está visível
});

// Aplica observador para cards e listas
document.querySelectorAll('.card, .lista-dados li').forEach(el => {
    // Define estado inicial invisível
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'all 0.6s';
    
    // Observa o elemento
    observer.observe(el);
});

// ===== EFEITO DE DIGITAÇÃO NO TÍTULO PRINCIPAL =====
// Um efeito extra bem legal!
const titulo = document.querySelector('.titulo-principal');
if (titulo) {
    const textoOriginal = titulo.textContent;
    titulo.textContent = '';
    
    let i = 0;
    function digitar() {
        if (i < textoOriginal.length) {
            titulo.textContent += textoOriginal.charAt(i);
            i++;
            setTimeout(digitar, 100);  // Velocidade da digitação
        }
    }
    
    // Começa a digitação quando a página carrega
    setTimeout(digitar, 500);
}

// ===== BOTÃO VOLTAR AO TOPO =====
// Cria um botão flutuante
const botaoTopo = document.createElement('button');
botaoTopo.innerHTML = '↑';
botaoTopo.style.cssText = `
    position: fixed;
    bottom: 30px;
    right: 30px;
    width: 50px;
    height: 50px;
    border-radius: 50%;
    background: linear-gradient(135deg, var(--roxo-principal), var(--azul-principal));
    color: white;
    border: none;
    cursor: pointer;
    font-size: 24px;
    display: none;
    box-shadow: 0 4px 10px rgba(0,0,0,0.3);
    z-index: 999;
`;

document.body.appendChild(botaoTopo);

// Mostra botão quando rola para baixo
window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
        botaoTopo.style.display = 'block';
    } else {
        botaoTopo.style.display = 'none';
    }
});

// Volta ao topo quando clica
botaoTopo.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});