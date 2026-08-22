const data = {
    n8n: [
        {
            title: "Why N8N? Give me 2-3 reasons why I should use it instead of just doing automation with AI tools",
            summary: "Uma discussão ativa sobre o uso do n8n em comparação com novas ferramentas de IA generativa (como Cursor ou Claude) para criar automações.",
            url: "https://www.reddit.com/r/n8n/comments/1ex5w33/why_n8n_give_me_23_reasons_why_i_should_use_it/"
        },
        {
            title: "Why I Left n8n for Python (And Was the Best Decision for My Projects)",
            summary: "Um usuário relata sua transição do n8n para Python puro. Ótimo debate técnico sobre os limites do no-code/low-code em automações complexas.",
            url: "https://www.reddit.com/r/n8n/comments/1ef407s/why_i_left_n8n_for_python_and_why_it_was_the_best/"
        },
        {
            title: "What are your personal n8n automations that actually deliver value?",
            summary: "Uma mina de ouro de inspiração. Os usuários compartilham automações práticas para o dia a dia e negócios que realmente os ajudaram a economizar tempo.",
            url: "https://www.reddit.com/r/n8n/comments/1e8y8k1/what_are_your_personal_n8n_automations_that/"
        },
        {
            title: "The coolest n8n directory I found categorized by popular creators",
            summary: "Um post compartilhando um diretório com vários templates e workflows criados pela comunidade, útil para clonar ideias prontas.",
            url: "https://www.reddit.com/r/n8n/comments/1f789j2/the_coolest_n8n_directory_i_found_categorized_by/"
        },
        {
            title: "Why is everyone so obsessed with n8n lately?",
            summary: "Discussão profunda sobre por que o n8n ganhou tanta força nos últimos tempos, abordando o open-source e a facilidade de self-host.",
            url: "https://www.reddit.com/r/n8n/comments/1h7346x/why_is_everyone_so_obsessed_with_n8n_lately/"
        }
    ],
    automacao: [
        {
            title: "Desafio de Automação de Vagas no Reddit do Mundo Real Concluído!",
            summary: "Um case prático brilhante de um usuário que usou n8n e IA para automatizar a busca de vagas e o envio de mensagens em processos seletivos.",
            url: "https://www.google.com/search?q=Desafio+de+Automação+de+Vagas+no+Reddit+do+Mundo+Real+Concluído!+site:reddit.com/r/n8n"
        },
        {
            title: "Automação de conteúdo simples para Instagram que eu construí para mim",
            summary: "Compartilhamento de um fluxo de automação para redes sociais que conecta planilhas e IA para gerar posts para o Instagram.",
            url: "https://www.google.com/search?q=Automação+de+conteúdo+simples+para+Instagram+que+eu+construí+para+mim+site:reddit.com/r/n8n"
        },
        {
            title: "Python para QA Automation no Brasil: mercado dominado por Java/JS?",
            summary: "Uma ótima discussão técnica voltada ao cenário brasileiro de automação de testes (QA), analisando quais linguagens valem mais a pena.",
            url: "https://www.google.com/search?q=Python+para+QA+Automation+no+Brasil+site:reddit.com/r/brdev"
        },
        {
            title: "Qual a melhor automação que você já fez que realmente resolveu um problema real?",
            summary: "Tópico onde vários usuários compartilham automações focadas em otimização de rotinas (pagamentos, administração) e produtividade pessoal.",
            url: "https://www.google.com/search?q=Qual+a+melhor+automação+que+você+já+fez+que+realmente+resolveu+um+problema+da+vida+real+site:reddit.com"
        },
        {
            title: "Que 'hacks' e automações utilizam no dia a dia?",
            summary: "Uma discussão aberta sobre scripts em Python, macros de Excel e integrações com o ChatGPT para hackear a produtividade.",
            url: "https://www.google.com/search?q=Que+hacks+e+automações+utilizam+no+dia+a+dia+site:reddit.com/r/devpt"
        }
    ]
};

function createCard(post, index) {
    return `
        <article class="card" style="animation: fadeInUp 0.5s ease ${index * 0.15}s forwards; opacity: 0;">
            <div class="card-number">0${index + 1}</div>
            <h2 class="card-title">${post.title}</h2>
            <p class="card-summary">${post.summary}</p>
            <div class="card-footer">
                <a href="${post.url}" target="_blank" rel="noopener noreferrer" class="card-link">
                    Acessar Post <i class="fa-solid fa-arrow-right"></i>
                </a>
            </div>
        </article>
    `;
}

function renderPosts() {
    const gridN8n = document.getElementById('grid-n8n');
    const gridAutomacao = document.getElementById('grid-automacao');

    gridN8n.innerHTML = data.n8n.map((post, i) => createCard(post, i)).join('');
    gridAutomacao.innerHTML = data.automacao.map((post, i) => createCard(post, i)).join('');
}

function initTabs() {
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active classes
            tabBtns.forEach(b => b.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));

            // Add active class to clicked button and corresponding content
            btn.classList.add('active');
            const tabId = btn.getAttribute('data-tab');
            document.getElementById(tabId).classList.add('active');
        });
    });
}

function initThemeToggle() {
    const toggleBtn = document.getElementById('theme-toggle');
    if (!toggleBtn) return;
    
    const icon = toggleBtn.querySelector('i');
    
    // Check local storage for theme preference
    if (localStorage.getItem('theme') === 'light') {
        document.body.classList.add('light-mode');
        icon.classList.replace('fa-sun', 'fa-moon');
    }
    
    toggleBtn.addEventListener('click', () => {
        document.body.classList.toggle('light-mode');
        if (document.body.classList.contains('light-mode')) {
            icon.classList.replace('fa-sun', 'fa-moon');
            localStorage.setItem('theme', 'light');
        } else {
            icon.classList.replace('fa-moon', 'fa-sun');
            localStorage.setItem('theme', 'dark');
        }
    });
}

document.addEventListener('DOMContentLoaded', () => {
    renderPosts();
    initTabs();
    initThemeToggle();
});
