document.addEventListener('DOMContentLoaded', function() {
    // Elementos
    const startQuizBtn = document.getElementById('startQuiz');
    const quizContainer = document.getElementById('quizContainer');
    const resultSection = document.getElementById('resultSection');
    const offerSection = document.getElementById('offerSection');
    const seeOfferBtn = document.getElementById('seeOfferBtn');
    const personalizedPlan = document.getElementById('personalizedPlan');
    
    // Respostas do usuário
    const userAnswers = {
        age: '',
        time: '',
        problem: '',
        motivation: '',
        religion: ''
    };
    
    // Iniciar questionário
    startQuizBtn.addEventListener('click', function() {
        quizContainer.style.display = 'block';
        this.style.display = 'none';
        document.querySelector('.hero').scrollIntoView({ behavior: 'smooth' });
    });
    
    // Navegação entre passos
    document.querySelectorAll('.btn-option').forEach(option => {
        option.addEventListener('click', function() {
            const currentStep = this.closest('.quiz-step');
            const nextStepId = this.getAttribute('data-next');
            
            // Salvar resposta
            const question = currentStep.querySelector('.quiz-question').textContent;
            const answer = this.textContent;
            
            if (question.includes('Quantos anos')) userAnswers.age = answer;
            else if (question.includes('quanto tempo')) userAnswers.time = answer;
            else if (question.includes('problemas')) userAnswers.problem = answer;
            else if (question.includes('motivação')) userAnswers.motivation = answer;
            else if (question.includes('orientação')) userAnswers.religion = answer;
            
            // Se for o último passo, mostrar resultado
            if (nextStepId === 'result') {
                showPersonalizedResult();
                quizContainer.style.display = 'none';
                resultSection.style.display = 'block';
                resultSection.scrollIntoView({ behavior: 'smooth' });
            } else {
                // Mostrar próximo passo
                currentStep.classList.remove('active');
                document.getElementById(nextStepId).classList.add('active');
            }
        });
    });
    
    // Mostrar oferta
    seeOfferBtn.addEventListener('click', function() {
        offerSection.style.display = 'block';
        offerSection.scrollIntoView({ behavior: 'smooth' });
    });
    
    // Gerar resultado personalizado
    function showPersonalizedResult() {
        let planHTML = '';
        
        // Baseado na idade
        if (userAnswers.age.includes('Menos de 18')) {
            planHTML += `<p><strong>Jovem guerreiro:</strong> Seu plano inclui técnicas especiais para jovens, focadas em construir hábitos saudáveis desde cedo.</p>`;
        } else if (userAnswers.age.includes('Mais de 45')) {
            planHTML += `<p><strong>Experiência respeitada:</strong> Métodos adaptados para sua maturidade, com foco em renovação espiritual e autocontrole.</p>`;
        } else {
            planHTML += `<p><strong>Adulto determinado:</strong> Estratégias para conciliar a luta contra o vício com suas responsabilidades diárias.</p>`;
        }
        
        // Baseado no tempo de vício
        if (userAnswers.time.includes('Mais de 3')) {
            planHTML += `<p><strong>Veterano na luta:</strong> Técnicas intensivas para quem já tentou parar muitas vezes, com foco em quebrar padrões profundos.</p>`;
        } else {
            planHTML += `<p><strong>Iniciante na mudança:</strong> Aproveite sua motivação recente para criar novos hábitos duradouros.</p>`;
        }
        
        // Baseado no problema principal
        planHTML += `<p><strong>Foco principal:</strong> `;
        if (userAnswers.problem.includes('Culpa')) {
            planHTML += `Exercícios para superar a culpa e reconstruir sua autoimagem.`;
        } else if (userAnswers.problem.includes('relacionamento')) {
            planHTML += `Técnicas para restaurar a intimidade e confiança no relacionamento.`;
        } else if (userAnswers.problem.includes('espiritual')) {
            planHTML += `Práticas espirituais para reconectar-se com o divino.`;
        } else if (userAnswers.problem.includes('produtividade')) {
            planHTML += `Métodos para redirecionar sua energia para metas produtivas.`;
        } else {
            planHTML += `Abordagem completa para todas as áreas afetadas.`;
        }
        
        // Baseado na motivação
        planHTML += `<p><strong>Sua motivação:</strong> `;
        if (userAnswers.motivation.includes('fé')) {
            planHTML += `Incluiremos passagens sagradas e orações específicas para fortalecer sua determinação.`;
        } else if (userAnswers.motivation.includes('família')) {
            planHTML += `Foco em reconstruir relacionamentos e ser o exemplo que sua família merece.`;
        } else if (userAnswers.motivation.includes('saúde')) {
            planHTML += `Exercícios para melhorar sua saúde mental e emocional.`;
        } else if (userAnswers.motivation.includes('produtividade')) {
            planHTML += `Técnicas para transformar sua energia em realizações profissionais.`;
        } else {
            planHTML += `Exercícios para fortalecer sua autoestima e amor próprio.`;
        }
        
        // Baseado na religião
        if (userAnswers.religion.includes('Cristianismo')) {
            planHTML += `<p><strong>Abordagem cristã:</strong> Baseado em Salmos, Provérbios e ensinamentos de Paulo sobre pureza e autocontrole.</p>`;
        } else if (userAnswers.religion.includes('Islâmica')) {
            planHTML += `<p><strong>Abordagem islâmica:</strong> Com orientações do Alcorão e Hadith sobre castidade e domínio próprio.</p>`;
        } else if (userAnswers.religion.includes('Sem abordagem')) {
            planHTML += `<p><strong>Abordagem secular:</strong> Técnicas psicológicas e de mudança de hábito sem conteúdo religioso.</p>`;
        } else {
            planHTML += `<p><strong>Abordagem espiritual universal:</strong> Princípios de autocontrole e crescimento pessoal aplicáveis a todas as crenças.</p>`;
        }
        
        personalizedPlan.innerHTML = planHTML;
    }
    
    // Contador regressivo (24 horas)
    const offerEnd = new Date();
    offerEnd.setHours(offerEnd.getHours() + 24);
    
    function updateCountdown() {
        const now = new Date();
        const diff = offerEnd - now;
        
        if (diff <= 0) {
            document.getElementById('countdown').textContent = "Oferta expirada!";
            return;
        }
        
        const hours = Math.floor(diff / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);
        
        document.getElementById('countdown').textContent = 
            `Termina em: ${hours}h ${minutes}m ${seconds}s`;
    }
    
    setInterval(updateCountdown, 1000);
    updateCountdown();
    
    // Rastrear cliques no botão de oferta
    document.querySelector('.offer .btn').addEventListener('click', function() {
        // Aqui você pode adicionar código de rastreamento (Facebook Pixel, Google Analytics, etc.)
        console.log('Botão de compra clicado - redirecionando para o pagamento');
    });
});