document.addEventListener("DOMContentLoaded", () => {
    const display = document.querySelector('input[name="display"]');
    const operators = ['+', '-', '*', '/'];

    // Select all buttons
    const buttons = Array.from(document.querySelectorAll('input[type="button"]'));

    // Remove inline onclick handlers so they don't run anymore
    buttons.forEach(btn => {
        try {
            // Remove DOM0 handler if present
            btn.onclick = null;
            // Remove the attribute so no inline code remains
            btn.removeAttribute('onclick');
        } catch (e) {
            // ignore if not present
        }
    });

    // Attach our single handler per button
    buttons.forEach(button => {
        button.addEventListener('click', () => {
            const value = button.value;

            // AC -> clear
            if (value === 'AC') {
                display.value = '';
                return;
            }

            // DE -> delete last char
            if (value === 'DE') {
                display.value = display.value.toString().slice(0, -1);
                return;
            }

            // = -> evaluate
            if (value === '=') {
                try {
                    // Prevent eval on empty or trailing operator
                    const lastChar = display.value.slice(-1);
                    if (display.value === '' || operators.includes(lastChar)) {
                        display.value = 'Error';
                        return;
                    }
                    display.value = eval(display.value);
                } catch {
                    display.value = 'Error';
                }
                return;
            }

            const lastChar = display.value.slice(-1);

            // Prevent starting expression with an operator
            if (display.value === '' && operators.includes(value)) {
                return;
            }

            // If both lastChar and incoming value are operators -> replace last operator
            if (operators.includes(lastChar) && operators.includes(value)) {
                display.value = display.value.slice(0, -1) + value;
                return;
            }

            // Prevent multiple decimals in the same number
            if (value === '.') {
                // Split by operators to get the current number chunk
                const parts = display.value.split(/[\+\-\*\/]/);
                const currentNumber = parts[parts.length - 1];
                if (currentNumber.includes('.')) {
                    return; // already has a dot
                }
            }

            // Default: append the button value
            display.value += value;
        });
    });

    // Optional: let Enter key trigger '='
    display.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            const eqBtn = buttons.find(b => b.value === '=');
            if (eqBtn) eqBtn.click();
        }
    });
});
