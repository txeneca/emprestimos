// script.js
// Navigation Toggle
document.getElementById('navToggle').addEventListener('click', function() {
    document.getElementById('navMenu').classList.toggle('active');
});

// Elements
const loanAmount = document.getElementById('loanAmount');
const loanAmountValue = document.getElementById('loanAmountValue');
const registrationFee = document.getElementById('registrationFee');
const totalToPay = document.getElementById('totalToPay');
const monthlyPayment = document.getElementById('monthlyPayment');

// Tabela de Empréstimos (conforme fornecida) – mapeada por prazo
const loanTable = {
    4: {5000: 6100, 6000: 7300, 8000: 9700},
    5: {12000: 14000, 15000: 17500},
    6: {25000: 28000, 37000: 41000},
    7: {50000: 54100, 64000: 69000},
    8: {68000: 76000, 86000: 97000},
    9: {87000: 97100, 100000: 115000},
    10:{101000:115100,135000:156000},
    11:{136000:156100,167000:194000},
    12:{168000:194100,189000:227000},
    13:{190000:227100,200000:230000}
};

// Construir mapa direto amount -> {total, months}
const loanMap = {};
Object.keys(loanTable).forEach(months => {
    const entries = loanTable[months];
    Object.keys(entries).forEach(amountStr => {
        const amount = parseInt(amountStr);
        loanMap[amount] = {
            total: entries[amountStr],
            months: parseInt(months)
        };
    });
});

// Array de valores permitidos (ordenado)
const allowedAmounts = Object.keys(loanMap).map(a => parseInt(a)).sort((a,b) => a-b);

// Função para achar o valor permitido mais próximo
function snapToAllowed(value) {
    let nearest = allowedAmounts[0];
    let minDiff = Math.abs(value - nearest);
    for (let i = 1; i < allowedAmounts.length; i++) {
        const diff = Math.abs(value - allowedAmounts[i]);
        if (diff < minDiff) {
            nearest = allowedAmounts[i];
            minDiff = diff;
        }
    }
    return nearest;
}

// Atualizar valores quando slider muda
function updateLoanValues() {
    // Pega valor bruto e "snap" para a opção válida mais próxima
    const raw = parseInt(loanAmount.value);
    const snapped = snapToAllowed(raw);

    // Ajusta o slider para valor exato da opção validada (faz o thumb "encaixar")
    if (snapped !== raw) {
        loanAmount.value = snapped;
    }

    const value = parseInt(loanAmount.value);
    loanAmountValue.textContent = value.toLocaleString('pt-MZ') + ' MZN';

    // Calcular taxa de inscrição (lógica estendida até 200.000)
    let fee = 0;
    if (value >= 5000 && value <= 8999) {
        fee = 514;
    } else if (value >= 9000 && value <= 12999) {
        fee = 699;
    } else if (value >= 13000 && value <= 16999) {
        fee = 799;
    } else if (value >= 17000 && value <= 21999) {
        fee = 899;
    } else if (value >= 22000 && value <= 29999) {
        fee = 999;
    } else if (value >= 30000 && value <= 40999) {
        fee = 1299;
    } else if (value >= 41000 && value <= 80999) {
        fee = 1399;
    } else if (value >= 81000 && value <= 120000) {
        fee = 1499;
    } else if (value >= 120001 && value <= 160000) {
        fee = 1699;
    } else if (value >= 160001 && value <= 200000) {
        fee = 1899;
    }

    registrationFee.textContent = fee.toLocaleString('pt-MZ') + ' MZN';

    // Procurar total e months no mapa
    if (loanMap[value]) {
        const total = loanMap[value].total;
        const months = loanMap[value].months;
        totalToPay.textContent = total.toLocaleString('pt-MZ') + ' MZN';
        monthlyPayment.textContent = Math.round(total / months).toLocaleString('pt-MZ') + ' MZN';
    } else {
        totalToPay.textContent = "-- MZN";
        monthlyPayment.textContent = "-- MZN";
    }
}

loanAmount.addEventListener('input', updateLoanValues);
updateLoanValues(); // inicializa

// Modal functionality
const loginBtn = document.getElementById('loginBtn');
const supportBtn = document.getElementById('supportBtn');
const loginModal = document.getElementById('loginModal');
const supportModal = document.getElementById('supportModal');
const closeButtons = document.querySelectorAll('.close-modal');

if (loginBtn) loginBtn.addEventListener('click', function(e) {
    e.preventDefault();
    loginModal.style.display = 'flex';
});

if (supportBtn) supportBtn.addEventListener('click', function() {
    supportModal.style.display = 'flex';
});

closeButtons.forEach(button => {
    button.addEventListener('click', function() {
        if (loginModal) loginModal.style.display = 'none';
        if (supportModal) supportModal.style.display = 'none';
    });
});

// Close modal when clicking outside
window.addEventListener('click', function(e) {
    if (e.target === loginModal) {
        loginModal.style.display = 'none';
    }
    if (e.target === supportModal) {
        supportModal.style.display = 'none';
    }
});

// Login Form Submission
const loginForm = document.getElementById('loginForm');
if (loginForm) loginForm.addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Login realizado com sucesso! Redirecionando para a área do cliente...');
    if (loginModal) loginModal.style.display = 'none';
});

// Animation on scroll
function animateOnScroll() {
    const elements = document.querySelectorAll('.animated');
    elements.forEach(element => {
        const position = element.getBoundingClientRect();
        if (position.top < window.innerHeight * 0.9) {
            element.classList.add('visible');
        }
    });
}

window.addEventListener('scroll', animateOnScroll);
window.addEventListener('load', animateOnScroll);

// Form Submission with manual payment instructions
const loanFormEl = document.getElementById('loanForm');
if (loanFormEl) {
    loanFormEl.addEventListener('submit', function(e) {
        e.preventDefault();

        // Verificar presença dos arquivos BI (simplesmente validar que existe um arquivo)
        const biFront = document.getElementById('biFront');
        const biBack = document.getElementById('biBack');
        if (!biFront || !biBack || !biFront.files.length || !biBack.files.length) {
            alert('Por favor, envie a frente e o verso do seu BI antes de continuar.');
            return;
        }

        // Coleta valores do formulário (exemplo)
        const formData = {
            emailPhone: document.getElementById('emailPhone').value,
            province: document.getElementById('province').value,
            neighborhood: document.getElementById('neighborhood').value,
            block: document.getElementById('block').value,
            houseNumber: document.getElementById('houseNumber').value,
            workSector: document.getElementById('workSector').value,
            loanAmount: parseInt(loanAmount.value)
        };

        // Calcular taxa de inscrição usando mesma lógica
        const loanValue = formData.loanAmount;
        let feeAmount = 0;
        if (loanValue >= 5000 && loanValue <= 8999) feeAmount = 514;
        else if (loanValue >= 9000 && loanValue <= 12999) feeAmount = 699;
        else if (loanValue >= 13000 && loanValue <= 16999) feeAmount = 799;
        else if (loanValue >= 17000 && loanValue <= 21999) feeAmount = 899;
        else if (loanValue >= 22000 && loanValue <= 29999) feeAmount = 999;
        else if (loanValue >= 30000 && loanValue <= 40999) feeAmount = 1299;
        else if (loanValue >= 41000 && loanValue <= 80999) feeAmount = 1399;
        else if (loanValue >= 81000 && loanValue <= 120000) feeAmount = 1499;
        else if (loanValue >= 120001 && loanValue <= 160000) feeAmount = 1699;
        else feeAmount = 1899;

        // Save form data to localStorage (mantive comportamento original)
        localStorage.setItem("loanData", JSON.stringify(formData));
        localStorage.setItem("registrationFee", feeAmount);

        // Atualizar valor na seção de pagamento
        document.getElementById('paymentAmount').textContent = feeAmount.toLocaleString('pt-MZ') + ' MZN';

        // Esconder formulário e mostrar instruções de pagamento
        document.getElementById('loanForm').closest('.form-container').style.display = 'none';
        document.getElementById('paymentInstructions').style.display = 'block';

        // Scroll para a seção de pagamento
        document.getElementById('paymentInstructions').scrollIntoView({ behavior: 'smooth' });
    });
}

// Handler para o formulário de comprovativo
const paymentProofForm = document.getElementById('paymentProofForm');
if (paymentProofForm) paymentProofForm.addEventListener('submit', function(e) {
    e.preventDefault();

    // Simular erro no envio (como no código original). Você pode alterar para sucesso se desejar.
    showNotification('Erro na sua foto de confirmação. Por favor, pague a taxa de inscrição e tente novamente.', 'error');

    // Limpar o input de arquivo
    document.getElementById('paymentProof').value = '';
});

// Support modal open
const supportBtnEl = document.querySelector('.support-btn');
if (supportBtnEl) supportBtnEl.addEventListener('click', function() {
    if (supportModal) supportModal.style.display = 'flex';
});

// Função para mostrar notificações
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = message;

    document.getElementById('notificationsContainer').appendChild(notification);

    // Remover após a animação
    setTimeout(() => {
        notification.remove();
    }, 5000);
}

// Notificações de empréstimos (aleatórias)
function showRandomNotification() {
    const names = ["Xavier", "Ana", "Paulo", "Maria", "Carlos", "Sofia", "Miguel", "Luísa", "João", "Teresa"];
    const provinces = ["Nampula", "Maputo", "Beira", "Gaza", "Tete", "Inhambane", "Sofala", "Zambezia", "Cabo Delgado", "Niassa"];
    
    const randomName = names[Math.floor(Math.random() * names.length)];
    const randomProvince = provinces[Math.floor(Math.random() * provinces.length)];
    // Escolher um valor aleatório entre os permitidos
    const randomLoan = allowedAmounts[Math.floor(Math.random() * allowedAmounts.length)];

    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.innerHTML = `<strong>${randomName}</strong>, de ${randomProvince}, acaba de receber ${randomLoan.toLocaleString('pt-MZ')} MZN!`;

    document.getElementById('notificationsContainer').appendChild(notification);

    // Remover após a animação
    setTimeout(() => {
        notification.remove();
    }, 8000);
}

// Mostrar primeira notificação após 3s e depois a cada 5s
setTimeout(() => {
    showRandomNotification();
    setInterval(showRandomNotification, 5000);
}, 3000);

// Depoimentos (mantive original)
const testimonials = [
    {
        content: "Recebi o valor no mesmo dia! Obrigado Txeneca",
        author: "João, de Beira"
    },
    {
        content: "Processo simples e taxas transparentes. Recomendo!",
        author: "Maria, de Maputo"
    },
    {
        content: "A equipe de suporte resolveu minha dúvida em minutos.",
        author: "Carlos, de Tete"
    },
    {
        content: "Melhor plataforma de empréstimos que já usei em Moçambique.",
        author: "Sofia, de Nampula"
    },
    {
        content: "Já fiz dois empréstimos e ambas as experiências foram excelentes.",
        author: "Miguel, de Inhambane"
    }
];

let currentTestimonial = 0;
const testimonialContainer = document.querySelector('.testimonials-container');

// Criar elementos de depoimento
testimonials.forEach((testimonial, index) => {
    const testimonialEl = document.createElement('div');
    testimonialEl.className = `testimonial ${index === 0 ? 'active' : ''}`;
    testimonialEl.innerHTML = `
        <p class="testimonial-content">${testimonial.content}</p>
        <div class="testimonial-author">- ${testimonial.author}</div>
    `;
    testimonialContainer.appendChild(testimonialEl);
});

// Rotação de depoimentos
function rotateTestimonials() {
    const allTestimonials = document.querySelectorAll('.testimonial');
    
    // Remover classe ativa atual
    allTestimonials.forEach(t => t.classList.remove('active'));
    
    // Avançar para o próximo
    currentTestimonial = (currentTestimonial + 1) % testimonials.length;
    
    // Adicionar classe ativa ao próximo
    allTestimonials[currentTestimonial].classList.add('active');
}

// Iniciar rotação a cada 10s
setInterval(rotateTestimonials, 10000);
