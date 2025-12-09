// --- DADOS DOS TROFÉUS ---
// Incluindo títulos oficiais e extintos conforme solicitado
const trophiesData = [
    {
        title: "MUNDIAL (COPA RIO)",
        year: "1951",
        desc: "O Primeiro Campeão Mundial da história. O Palmeiras venceu a Juventus da Itália no Maracanã para mais de 100 mil pessoas, resgatando a autoestima do futebol brasileiro.",
        type: "special" // Destaque Dourado
    },
    {
        title: "LIBERTADORES DA AMÉRICA",
        year: "1999, 2020, 2021",
        desc: "A Glória Eterna conquistada três vezes. Destaque para as vitórias sobre Deportivo Cali, Santos e Flamengo.",
        type: "continental"
    },
    {
        title: "CAMPEONATO BRASILEIRO",
        year: "12 Títulos (Recordista)",
        desc: "O Maior Campeão do Brasil. Inclui as conquistas da Taça Brasil e do Robertão (1960, 1967x2, 1969, 1972, 1973, 1993, 1994, 2016, 2018, 2022, 2023).",
        type: "national"
    },
    {
        title: "COPA MERCOSUL",
        year: "1998",
        desc: "Torneio continental extinto. O Palmeiras venceu o Cruzeiro na final com o gol lendário de Arce.",
        type: "extinct"
    },
    {
        title: "COPA DO BRASIL",
        year: "1998, 2012, 2015, 2020",
        desc: "Tetracampeão nacional mata-mata.",
        type: "national"
    },
    {
        title: "TAÇA BRASIL",
        year: "1960, 1967",
        desc: "Antigo formato do campeonato nacional, reconhecido pela CBF. Vencidas na era da Primeira Academia.",
        type: "extinct"
    },
    {
        title: "TORNEIO ROBERTÃO",
        year: "1967, 1969",
        desc: "Torneio Roberto Gomes Pedrosa, precursor do atual Brasileirão. O Palmeiras dominou esta era.",
        type: "extinct"
    },
    {
        title: "COPA DOS CAMPEÕES",
        year: "2000",
        desc: "Torneio extinto que reunia os campeões regionais do Brasil. Vencido contra o Sport.",
        type: "extinct"
    },
    {
        title: "PAULISTÃO",
        year: "26 Títulos",
        desc: "Hegemonia estadual, desde 1920 até a era atual.",
        type: "regional"
    }
];

// --- RENDERIZAÇÃO DOS TROFÉUS ---
const grid = document.getElementById('trophy-grid');

trophiesData.forEach(trophy => {
    const card = document.createElement('div');
    // Adiciona classe special se for o Mundial
    card.className = `card ${trophy.type === 'special' ? 'special' : ''}`;
    
    card.innerHTML = `
        <h3>${trophy.title}</h3>
        <span>${trophy.year}</span>
    `;

    // Evento de Click para Modal
    card.addEventListener('click', () => openModal(trophy));
    grid.appendChild(card);
});

// --- LÓGICA DO MODAL ---
const modal = document.getElementById('modal');
const closeBtn = document.querySelector('.close-modal');

function openModal(data) {
    document.getElementById('modal-title').innerText = data.title;
    document.getElementById('modal-year').innerText = data.year;
    document.getElementById('modal-desc').innerText = data.desc;
    modal.style.display = 'flex';
}

closeBtn.addEventListener('click', () => {
    modal.style.display = 'none';
});

// Fechar ao clicar fora
window.onclick = function(event) {
    if (event.target == modal) {
        modal.style.display = 'none';
    }
}

// --- NAVEGAÇÃO SPA ---
const navLinks = document.querySelectorAll('.nav-item');
const sections = document.querySelectorAll('.section');

navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('data-target');
        
        // Atualiza Menu
        navLinks.forEach(nav => nav.classList.remove('active'));
        link.classList.add('active');

        // Troca Seção com Fade
        sections.forEach(sec => {
            sec.classList.remove('active-section');
            if(sec.id === targetId) {
                sec.classList.add('active-section');
            }
        });
    });
});

// Função global para botão da Home
window.navigateTo = function(targetId) {
    const link = document.querySelector(`[data-target="${targetId}"]`);
    link.click();
}

// --- SCROLL REVEAL (INTERSECTION OBSERVER) ---
// Detecta quando o elemento entra na tela
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.2 }); // Dispara quando 20% do item estiver visível

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));