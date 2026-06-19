const bankSelect      = document.getElementById('bank');
const psSelect        = document.getElementById('ps');
const numInputs       = [
    document.getElementById('n1'),
    document.getElementById('n2'),
    document.getElementById('n3'),
    document.getElementById('n4')
];
const holderInput     = document.getElementById('name');
const monthSelect     = document.getElementById('month');
const yearSelect      = document.getElementById('year');
const btnSubmit       = document.getElementById('submitBtn');
const cardBody        = document.getElementById('cardBody');


const cardPreview     = document.getElementById('cardPreview');
const cBank           = document.getElementById('cBank');
const cPs             = document.getElementById('cPs');
const cardNum         = document.getElementById('cardNum');
const cardHolder      = document.getElementById('cHolder');
const cardExpireDate  = document.getElementById('cExpire');

//
function updateCard() {
    cBank.textContent        = bankSelect.value  || 'БАНК';
    cPs.textContent          = psSelect.value    || '●●●';
    cardHolder.textContent   = holderInput.value || 'ИМЯ ДЕРЖАТЕЛЯ';
    cardNum.textContent      = numInputs.map(el => el.value || '••••').join(' ');
    cardExpireDate.textContent = `${monthSelect.value || 'MM'}/${yearSelect.value.slice(2) || 'YY'}`;

    // Цвет карточки по банку
    cardPreview.className = 'card-preview';
    if (bankSelect.value) cardPreview.classList.add(`bank-${bankSelect.value}`);
}

//
numInputs.forEach((input, i) => {
    input.addEventListener('input', () => {
        input.value = input.value.replace(/\D/g, '');
        if (input.value.length === 4 && i < 3) numInputs[i + 1].focus();
        updateCard();
    });

    input.addEventListener('keydown', e => {
        if (e.key === 'Backspace' && input.value === '' && i > 0) numInputs[i - 1].focus();
    });
});

//
[bankSelect, psSelect, monthSelect, yearSelect].forEach(el =>
    el.addEventListener('change', updateCard)
);

holderInput.addEventListener('input', () => {
    holderInput.value = holderInput.value.toUpperCase();
    updateCard();
});

//
btnSubmit.addEventListener('click', () => {
    // Валидация
    if (!bankSelect.value || !psSelect.value || !holderInput.value.trim() ||
        !monthSelect.value || !yearSelect.value ||
        numInputs.some(el => el.value.length < 4)) {
        alert('Заполните все поля');
        return;
    }

    // Убираем заглушку
    cardBody.querySelector('.empty-row')?.remove();

   
    const tr = document.createElement('tr');
    tr.innerHTML = `
        <td>${bankSelect.value}</td>
        <td>${psSelect.value}</td>
        <td>${numInputs[0].value} ${numInputs[1].value} •••• ${numInputs[3].value}</td>
        <td>${holderInput.value.trim()}</td>
        <td>${monthSelect.value}/${yearSelect.value.slice(2)}</td>
    `;
    cardBody.appendChild(tr);

    // Сброс формы и карточки
    bankSelect.selectedIndex  = 0;
    psSelect.selectedIndex    = 0;
    monthSelect.selectedIndex = 0;
    yearSelect.selectedIndex  = 0;
    holderInput.value = '';
    numInputs.forEach(el => el.value = '');
    updateCard();
});