// js/saveSelections.js

document.addEventListener('DOMContentLoaded', () => {
    const radioButtons = document.querySelectorAll('input[type="radio"]');

    radioButtons.forEach(radio => {
        radio.addEventListener('change', (event) => {
            const category = event.target.name;
            const value = event.target.value;

            localStorage.setItem(category, value);
            console.log(`Saved selection: ${category} = ${value}`);
        });

        const category = radio.name;
        const savedValue = localStorage.getItem(category);
        if (savedValue && radio.value === savedValue) {
            radio.checked = true;
        }
    });
});
