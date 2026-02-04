document.addEventListener('DOMContentLoaded', () => {
    const selectableInputs = document.querySelectorAll('input[type="radio"], input[type="date"]');

    selectableInputs.forEach(input => {
        const category = input.name;
        if (!category) {
            console.warn('Input found without a "name" attribute. It will not be saved:', input);
            return; 
        }

        input.addEventListener('change', (event) => {
            const value = event.target.value;

            localStorage.setItem(category, value);
            console.log(`Saved selection: ${category} = ${value}`);
        });

        const savedValue = localStorage.getItem(category);
        if (savedValue) {
            if (input.type === 'radio' && input.value === savedValue) {
                input.checked = true;
            } else if (input.type === 'date') {
                input.value = savedValue;
            }
        }
    });
});
