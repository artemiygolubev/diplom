// registration.js
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('registrationForm');
    
    // Поля
    const nameInput = document.getElementById('userName');
    const phoneInput = document.getElementById('userPhone');
    const emailInput = document.getElementById('userEmail');
    const passwordInput = document.getElementById('userPassword');
    const confirmInput = document.getElementById('userPasswordConfirm');
    const agreeCheckbox = document.getElementById('agreeCheckbox');
    
    // Элементы ошибок
    const nameError = document.getElementById('nameError');
    const phoneError = document.getElementById('phoneError');
    const emailError = document.getElementById('emailError');
    const passwordError = document.getElementById('passwordError');
    const confirmError = document.getElementById('confirmError');
    const agreeError = document.getElementById('agreeError');
    
    // ===== ФОРМАТИРОВАНИЕ ТЕЛЕФОНА =====
    function formatPhone(input) {
        let value = input.value.replace(/\D/g, '');
        
        if (value.startsWith('8')) {
            value = '7' + value.slice(1);
        }
        
        if (value.length <= 11) {
            let formatted = '+7';
            
            if (value.length > 1) {
                formatted += ' ' + value.slice(1, 4);
            }
            if (value.length >= 4) {
                formatted += ' ' + value.slice(4, 7);
            }
            if (value.length >= 7) {
                formatted += ' ' + value.slice(7, 9);
            }
            if (value.length >= 9) {
                formatted += ' ' + value.slice(9, 11);
            }
            
            input.value = formatted.trim();
        }
    }
    
    // ===== ВАЛИДАЦИЯ ИМЕНИ =====
    function validateName() {
        const value = nameInput.value.trim();
        const regex = /^[А-Яа-яA-Za-z]+$/;
        
        if (value === '') {
            nameError.textContent = 'Введите ваше имя. Как к вам обращаться?';
            nameInput.classList.add('error');
            nameInput.classList.remove('valid');
            return false;
        } else if (value.length < 2) {
            nameError.textContent = 'Слишком короткое имя. Минимум 2 символа';
            nameInput.classList.add('error');
            nameInput.classList.remove('valid');
            return false;
        } else if (value.length > 30) {
            nameError.textContent = 'Слишком длинное имя. Максимум 30 символов';
            nameInput.classList.add('error');
            nameInput.classList.remove('valid');
            return false;
        } else if (!regex.test(value)) {
            nameError.textContent = 'Имя должно содержать только буквы (русские или английские)';
            nameInput.classList.add('error');
            nameInput.classList.remove('valid');
            return false;
        } else {
            nameError.textContent = '';
            nameInput.classList.remove('error');
            nameInput.classList.add('valid');
            return true;
        }
    }
    
    // ===== ВАЛИДАЦИЯ ТЕЛЕФОНА =====
    function validatePhone() {
        let value = phoneInput.value.trim();
        const digits = value.replace(/\D/g, '');
        
        if (value === '' || digits === '7') {
            phoneError.textContent = 'Введите номер телефона.';
            phoneInput.classList.add('error');
            phoneInput.classList.remove('valid');
            return false;
        } else if (digits.length !== 11) {
            phoneError.textContent = 'Номер должен содержать 10 цифр после +7. Пример: +7 900 123 45 67';
            phoneInput.classList.add('error');
            phoneInput.classList.remove('valid');
            return false;
        } else if (digits[0] !== '7') {
            phoneError.textContent = 'Номер должен начинаться с +7 (Россия)';
            phoneInput.classList.add('error');
            phoneInput.classList.remove('valid');
            return false;
        } else {
            phoneError.textContent = '';
            phoneInput.classList.remove('error');
            phoneInput.classList.add('valid');
            return true;
        }
    }
    
    // ===== ВАЛИДАЦИЯ EMAIL (он же логин) =====
    function validateEmail() {
        const value = emailInput.value.trim();
        const regex = /^[^\s@]+@([^\s@.,]+\.)+[^\s@.,]{2,}$/;
        
        if (value === '') {
            emailError.textContent = 'Введите электронную почту. Она будет использоваться как логин для входа';
            emailInput.classList.add('error');
            emailInput.classList.remove('valid');
            return false;
        } else if (!regex.test(value)) {
            emailError.textContent = 'Введите корректный email в формате: имя@домен.зона (например, ivan@mail.ru)';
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
            passwordError.textContent = 'Введите пароль. Он защитит ваш аккаунт';
            passwordInput.classList.add('error');
            passwordInput.classList.remove('valid');
            return false;
        } else if (value.length < 6) {
            passwordError.textContent = 'Пароль слишком короткий. Минимум 6 символов для безопасности';
            passwordInput.classList.add('error');
            passwordInput.classList.remove('valid');
            return false;
        } else if (value.length > 30) {
            passwordError.textContent = 'Пароль слишком длинный. Максимум 30 символов';
            passwordInput.classList.add('error');
            passwordInput.classList.remove('valid');
            return false;
        } else {
            passwordError.textContent = '';
            passwordInput.classList.remove('error');
            passwordInput.classList.add('valid');
            validateConfirm();
            return true;
        }
    }
    
    // ===== ПРОВЕРКА ПОДТВЕРЖДЕНИЯ ПАРОЛЯ =====
    function validateConfirm() {
        const password = passwordInput.value;
        const confirm = confirmInput.value;
        
        if (confirm === '') {
            confirmError.textContent = 'Повторите пароль, чтобы убедиться, что не ошиблись';
            confirmInput.classList.add('error');
            confirmInput.classList.remove('valid');
            return false;
        } else if (password !== confirm) {
            confirmError.textContent = 'Пароли не совпадают. Пожалуйста, проверьте и повторите ввод';
            confirmInput.classList.add('error');
            confirmInput.classList.remove('valid');
            return false;
        } else {
            confirmError.textContent = '';
            confirmInput.classList.remove('error');
            confirmInput.classList.add('valid');
            return true;
        }
    }
    
    // ===== ПРОВЕРКА ЧЕКБОКСА =====
    function validateAgree() {
        if (!agreeCheckbox.checked) {
            agreeError.textContent = 'Вы должны согласиться на обработку персональных данных, чтобы продолжить регистрацию';
            agreeCheckbox.classList.add('error');
            return false;
        } else {
            agreeError.textContent = '';
            agreeCheckbox.classList.remove('error');
            return true;
        }
    }
    
    // ===== СОБЫТИЯ =====
    nameInput.addEventListener('input', validateName);
    emailInput.addEventListener('input', validateEmail);
    passwordInput.addEventListener('input', validatePassword);
    confirmInput.addEventListener('input', validateConfirm);
    agreeCheckbox.addEventListener('change', validateAgree);
    
    // События для телефона
    phoneInput.addEventListener('input', function() {
        formatPhone(this);
        validatePhone();
    });
    
    phoneInput.addEventListener('focus', function() {
        if (this.value === '') {
            this.value = '+7';
        }
    });
    
    phoneInput.addEventListener('blur', function() {
        if (this.value === '+7') {
            this.value = '';
            phoneError.textContent = 'Введите номер телефона. Он нужен для связи и уведомлений о бронированиях';
            phoneInput.classList.add('error');
            phoneInput.classList.remove('valid');
        }
    });
    
    // ===== ОТПРАВКА ФОРМЫ =====
    form.addEventListener('submit', function(e) {
        const isNameValid = validateName();
        const isPhoneValid = validatePhone();
        const isEmailValid = validateEmail();
        const isPasswordValid = validatePassword();
        const isConfirmValid = validateConfirm();
        const isAgreeValid = validateAgree();
        
        if (!isNameValid || !isPhoneValid || !isEmailValid || 
            !isPasswordValid || !isConfirmValid || !isAgreeValid) {
            e.preventDefault();
        }
    });
});