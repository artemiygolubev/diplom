// login.js
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('loginForm');
    const emailInput = document.getElementById('userLogin');
    const passwordInput = document.getElementById('userPassword');
    
    const emailError = document.getElementById('loginError');
    const passwordError = document.getElementById('passwordError');
    
    // ===== ВАЛИДАЦИЯ EMAIL =====
    function validateEmail() {
        const value = emailInput.value.trim();
        const regex = /^[^\s@]+@([^\s@.,]+\.)+[^\s@.,]{2,}$/;
        
        if (value === '') {
            emailError.textContent = 'Введите электронную почту';
            emailInput.classList.add('error');
            emailInput.classList.remove('valid');
            return false;
        } else if (!regex.test(value)) {
            emailError.textContent = 'Введите корректный email (например, ivan@mail.ru)';
            emailInput.classList.add('error');
            emailInput.classList.remove('valid');
            return false;
        } else {
            emailError.textContent = '';
            emailInput.classList.remove('error');
            emailInput.classList.add('valid');
            return true;
        }
    }
    
    // ===== ВАЛИДАЦИЯ ПАРОЛЯ =====
    function validatePassword() {
        const value = passwordInput.value;
        
        if (value === '') {
            passwordError.textContent = 'Введите пароль';
            passwordInput.classList.add('error');
            passwordInput.classList.remove('valid');
            return false;
        } else if (value.length < 6) {
            passwordError.textContent = 'Пароль должен содержать минимум 6 символов';
            passwordInput.classList.add('error');
            passwordInput.classList.remove('valid');
            return false;
        } else {
            passwordError.textContent = '';
            passwordInput.classList.remove('error');
            passwordInput.classList.add('valid');
            return true;
        }
    }
    
    // ===== СОБЫТИЯ =====
    emailInput.addEventListener('input', validateEmail);
    passwordInput.addEventListener('input', validatePassword);
    
    // ===== ОТПРАВКА ФОРМЫ =====
    form.addEventListener('submit', function(e) {
        const isEmailValid = validateEmail();
        const isPasswordValid = validatePassword();
        
        if (!isEmailValid || !isPasswordValid) {
            e.preventDefault();
            return;
        }
        
        // Если валидация пройдена, форма отправится на сервер
        // Дальше бекенд проверит существование пользователя
    });
});