function updatePlan(planType) {
    let planData = {};

    switch (planType) {
        case 'basic':
            planData = {
                title: 'Básico',
                price: 'Grátis',
                features: ['1 Projeto', 'Suporte Comunitário', 'Acesso via Web'],
                color: 'text-blue-600'
            };
            break;
        case 'pro':
            planData = {
                title: 'Pro',
                price: 'R$ 49/mês',
                features: ['Projetos Ilimitados', 'Suporte Prioritário', 'Analytics Avançado'],
                color: 'text-indigo-600'
            };
            break;
        case 'premium':
            planData = {
                title: 'Premium',
                price: 'R$ 99/mês',
                features: ['Tudo do Pro', 'Consultoria Mensal', 'API Dedicada'],
                color: 'text-purple-600'
            };
            break;
        default:            planData = {
                title: 'Erro',
                price: '---',
                features: ['Plano não encontrado'],
                color: 'text-red-600'
            };
    }

    renderCard(planData, planType);
}

function renderCard(data, type) {
    const card = document.getElementById('plan-card');
    card.innerHTML = `
        <div class="text-center">
            <h2 class="text-sm uppercase tracking-widest font-bold ${data.color} mb-2">${data.title}</h2>
            <div class="text-5xl font-extrabold text-slate-900 mb-6">${data.price}</div>
            <ul class="text-left space-y-4 mb-8">
                ${data.features.map(f => `
                    <li class="flex items-center text-slate-600">
                        <svg class="w-5 h-5 mr-3 ${data.color}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
                        ${f}
                    </li>
                `).join('')}
            </ul>
            <button class="w-full py-4 px-6 rounded-xl bg-slate-900 text-white font-bold hover:bg-slate-800 transition-all transform hover:-translate-y-1">
                Assinar Agora
            </button>
        </div>
    `;

    document.querySelectorAll('.plan-btn').forEach(btn => {
        btn.classList.remove('bg-white', 'shadow-sm', 'text-slate-900');
    });
    const activeBtn = document.getElementById(`btn-${type}`);
    if (activeBtn) activeBtn.classList.add('bg-white', 'shadow-sm', 'text-slate-900');
}

updatePlan('basic');