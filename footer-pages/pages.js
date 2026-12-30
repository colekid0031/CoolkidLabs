// Small front-end interactions for the informational pages.
// Contact submission and payment processing still require a real service.

document.addEventListener('DOMContentLoaded', () => {
    const contactForm = document.querySelector('[data-contact-form]');
    const contactStatus = document.querySelector('[data-contact-status]');

    if (contactForm && contactStatus) {
        contactForm.addEventListener('submit', (event) => {
            event.preventDefault();
            contactStatus.textContent =
                'This preview form is not connected yet. Add a form endpoint or form service before publishing it.';
        });
    }

    const frequencyButtons = document.querySelectorAll('[data-donation-frequency]');
    const amountButtons = document.querySelectorAll('[data-donation-amount]');
    const customAmount = document.querySelector('[data-custom-donation]');
    const summary = document.querySelector('[data-donation-summary]');
    const checkoutButton = document.querySelector('[data-donation-checkout]');

    if (!summary) return;

    let frequency = 'one-time';
    let amount = 25;

    const formatAmount = (value) => {
        const numericValue = Number(value);
        if (!Number.isFinite(numericValue) || numericValue <= 0) return null;
        return new Intl.NumberFormat('en-GH', {
            style: 'currency',
            currency: 'GHS',
            maximumFractionDigits: 2
        }).format(numericValue);
    };

    const updateSummary = () => {
        const formatted = formatAmount(amount);
        summary.textContent = formatted
            ? `Selected support: ${formatted}, ${frequency === 'monthly' ? 'monthly' : 'one time'}.`
            : 'Enter a valid amount greater than zero.';
    };

    frequencyButtons.forEach((button) => {
        button.addEventListener('click', () => {
            frequency = button.dataset.donationFrequency;
            frequencyButtons.forEach((item) => {
                item.setAttribute('aria-pressed', String(item === button));
            });
            updateSummary();
        });
    });

    amountButtons.forEach((button) => {
        button.addEventListener('click', () => {
            amount = Number(button.dataset.donationAmount);
            if (customAmount) customAmount.value = '';
            amountButtons.forEach((item) => {
                item.setAttribute('aria-pressed', String(item === button));
            });
            updateSummary();
        });
    });

    if (customAmount) {
        customAmount.addEventListener('input', () => {
            amount = Number(customAmount.value);
            amountButtons.forEach((item) => item.setAttribute('aria-pressed', 'false'));
            updateSummary();
        });
    }

    if (checkoutButton) {
        checkoutButton.addEventListener('click', () => {
            const formatted = formatAmount(amount);
            summary.textContent = formatted
                ? `Your selection is ${formatted}, ${frequency === 'monthly' ? 'monthly' : 'one time'}. Donation checkout has not been connected yet. Add your chosen payment provider before accepting donations.`
                : 'Please enter a valid amount greater than zero.';
        });
    }

    updateSummary();
});
