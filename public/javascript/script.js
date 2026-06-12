// Runtime Document Object Model Interceptor Events
document.addEventListener('DOMContentLoaded', () => {
    console.log('Core UI Client Script Subsystem successfully deployed.');

    // Auto-timeout error messages from layout containers if visible
    const errorAlerts = document.querySelectorAll('.alert-error, [style*="color: red"]');
    if (errorAlerts.length > 0) {
        setTimeout(() => {
            errorAlerts.forEach(alert => {
                alert.style.transition = 'opacity 0.5s ease';
                alert.style.opacity = '0';
                setTimeout(() => alert.remove(), 500);
            });
        }, 4000); // Fades out automatically after 4 seconds
    }

    // Dynamic Intercept Confirmation on Critical Actions (e.g., Purge Actions)
    const destructiveForms = document.querySelectorAll('form[action*="/delete/"]');
    destructiveForms.forEach(form => {
        form.addEventListener('submit', (event) => {
            const verificationChoice = confirm('Security Protocol Check: Are you sure you want to permanently delete this relational database node record? This structural mutation cannot be undone.');
            if (!verificationChoice) {
                event.preventDefault(); // HALT execution stream
            }
        });
    });

    // Handle Client-Side Realtime Price Validation Controls on Forms
    const validationForm = document.querySelector('form[action="/products/create"]');
    if (validationForm) {
        const priceInputField = validationForm.querySelector('input[name="price"]');
        validationForm.addEventListener('submit', (e) => {
            if (priceInputField && parseFloat(priceInputField.value) <= 0) {
                e.preventDefault();
                alert('Validation Range Fault: Financial metric pricing value node must be greater than $0.00.');
            }
        });
    }
});
