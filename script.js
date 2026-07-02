const jumlahButtons = document.querySelectorAll('.btn_jumlah');
const jenisButtons = document.querySelectorAll('.btn_jenis');
const rollButton = document.getElementById('roll');
const modifierInput = document.getElementById('inp_modifier');
const resultArea = document.getElementById('resultArea');

let jumlahDadu = 1;
let jenisDadu = 6;

function setActiveButton(buttons, activeButton) {
    buttons.forEach((button) => {
        button.classList.toggle('active', button === activeButton);
    });
}

jumlahButtons.forEach((button) => {
    button.addEventListener('click', () => {
        setActiveButton(jumlahButtons, button);
        jumlahDadu = Number(button.dataset.value);
    });
});

jenisButtons.forEach((button) => {
    button.addEventListener('click', () => {
        setActiveButton(jenisButtons, button);
        jenisDadu = Number(button.dataset.value);
    });
});

function formatResultMessage(rolls, modifier, total) {
    const rollsText = rolls.join(' + ');

    if (modifier === 0) {
        return `Hasil lemparan: ${rollsText} = <span class="total-highlight">${total}</span>`;
    }

    const modifierText = modifier > 0 ? `+ ${modifier}` : `- ${Math.abs(modifier)}`;
    return `Hasil lemparan: ${rollsText} <span class="modifier-highlight">${modifierText}</span> = <span class="total-highlight">${total}</span>`;
}

function roll() {
    const modifier = Number.parseInt(modifierInput.value, 10) || 0;
    const rolls = [];

    for (let index = 0; index < jumlahDadu; index += 1) {
        const rollResult = Math.floor(Math.random() * jenisDadu) + 1;
        rolls.push(rollResult);
    }

    const total = rolls.reduce((sum, value) => sum + value, 0) + modifier;

    resultArea.innerHTML = `
        <p class="result-title">Hasil lemparan</p>
        <p class="result-value">${formatResultMessage(rolls, modifier, total)}</p>
    `;
}

rollButton.addEventListener('click', roll);