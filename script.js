function copyToClipboard() {
    navigator.clipboard.writeText("+79285494855").then(function() {
        const message = document.getElementById('successMessage');
        message.classList.add('show');
        setTimeout(() => message.classList.remove('show'), 2000);
    });
}

// Анимация появления кнопок при загрузке
document.addEventListener('DOMContentLoaded', function() {
    const buttons = document.querySelectorAll('.compact-btn');
    buttons.forEach((button, index) => {
        setTimeout(() => {
            button.style.opacity = '0';
            button.style.transform = 'translateY(20px)';
            button.style.transition = 'all 0.4s ease';
            
            setTimeout(() => {
                button.style.opacity = '1';
                button.style.transform = 'translateY(0)';
            }, 50);
        }, index * 100);
    });
});