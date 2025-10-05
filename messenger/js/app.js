// Здесь будет логика нашего мессенджера

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Функция для очистки HTML от потенциально вредоносного кода
function sanitizeHTML(str) {
    const div = document.createElement('div');
    div.appendChild(document.createTextNode(str));
    return div.innerHTML;
}

document.addEventListener('DOMContentLoaded', () => {
    const authScreen = document.getElementById('auth-screen');
    const chatScreen = document.getElementById('chat-screen');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const loginButton = document.getElementById('login-button');
    const signupButton = document.getElementById('signup-button');
    const logoutButton = document.getElementById('logout-button');
    const messageInput = document.getElementById('message-input');
    const sendButton = document.getElementById('send-button');
    const messagesDiv = document.getElementById('messages');

    function showScreen(screenId) {
        authScreen.style.display = 'none';
        chatScreen.style.display = 'none';
        document.getElementById(screenId).style.display = 'flex'; // Используем flex для центрирования
    }

    // Валидация email
    emailInput.addEventListener('input', () => {
        if (!isValidEmail(emailInput.value)) {
            emailInput.style.borderColor = 'red';
        } else {
            emailInput.style.borderColor = ''; // Сбросить цвет границы
        }
    });

    // Обработчики кнопок аутентификации
    signupButton.addEventListener('click', async () => {
        const email = emailInput.value;
        const password = passwordInput.value;
        if (!isValidEmail(email)) {
            alert('Пожалуйста, введите корректный email.');
            return;
        }
        try {
            await auth.createUserWithEmailAndPassword(email, password);
            alert('Регистрация успешна! Теперь вы можете войти.');
        } catch (error) {
            alert(`Ошибка регистрации: ${error.message}`);
        }
    });

    loginButton.addEventListener('click', async () => {
        const email = emailInput.value;
        const password = passwordInput.value;
        if (!isValidEmail(email)) {
            alert('Пожалуйста, введите корректный email.');
            return;
        }
        try {
            await auth.signInWithEmailAndPassword(email, password);
            alert('Вход выполнен успешно!');
        } catch (error) {
            alert(`Ошибка входа: ${error.message}`);
        }
    });

    logoutButton.addEventListener('click', async () => {
        try {
            await auth.signOut();
            alert('Вы вышли из системы.');
        } catch (error) {
            alert(`Ошибка выхода: ${error.message}`);
        }
    });

    // Отслеживание состояния аутентификации
    auth.onAuthStateChanged(user => {
        if (user) {
            showScreen('chat-screen');
            // Загрузка сообщений
            db.collection('messages').orderBy('timestamp').onSnapshot(snapshot => {
                messagesDiv.innerHTML = ''; // Очищаем старые сообщения
                snapshot.forEach(doc => {
                    const message = doc.data();
                    const messageElement = document.createElement('div');
                    messageElement.classList.add('message');
                    if (message.uid === user.uid) {
                        messageElement.style.textAlign = 'right';
                        messageElement.style.backgroundColor = '#dcf8c6'; // Отправленные
                    } else {
                        messageElement.style.textAlign = 'left';
                        messageElement.style.backgroundColor = '#ffffff'; // Полученные
                    }
                    messageElement.innerHTML = `<strong>${sanitizeHTML(message.userName || 'Аноним')}:</strong> ${sanitizeHTML(message.text)}`;
                    messagesDiv.appendChild(messageElement);
                });
                messagesDiv.scrollTop = messagesDiv.scrollHeight; // Прокрутка вниз
            });
        } else {
            showScreen('auth-screen');
        }
    });

    // Отправка сообщений
    sendButton.addEventListener('click', async () => {
        const text = messageInput.value.trim();
        if (text.length > 0 && auth.currentUser) {
            await db.collection('messages').add({
                uid: auth.currentUser.uid,
                userName: auth.currentUser.email, // Или displayName, если есть
                text: sanitizeHTML(text), // Очищаем текст перед отправкой
                timestamp: firebase.firestore.FieldValue.serverTimestamp()
            });
            messageInput.value = ''; // Очищаем поле ввода
        }
    });

    // Изначально показываем экран аутентификации
    showScreen('auth-screen');
});