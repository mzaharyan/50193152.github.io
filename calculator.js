document.addEventListener('DOMContentLoaded', function() {
    let selectedProduct = '';
    let productPrice = 0;

    // Регулярное выражение для проверки ввода (только положительные целые числа)
    const quantityRegex = /^[1-9]\d*$/;

    // Элементы DOM
    const quantityInput = document.getElementById('quantity');
    const quantityError = document.getElementById('quantityError');
    const resultDiv = document.getElementById('result');
    const calculateBtn = document.getElementById('calculate-btn');
    const resetBtn = document.getElementById('reset-btn');
    const productImages = document.querySelectorAll('.product-image');

    // Функция выбора товара
    function selectProduct(event) {
        const selectedImg = event.target;

        if (selectedImg.classList.contains('product-image')) {
            // Убираем выделение со всех изображений
            productImages.forEach(function(img) {
                img.classList.remove('selected');
            });
            
            // Добавляем выделение выбранному изображению
            selectedImg.classList.add('selected');
            selectedProduct = selectedImg.id;
            productPrice = parseFloat(selectedImg.getAttribute('data-price'));
            
            // Скрываем сообщение об ошибке при выборе товара
            hideError();
        }
    }

    // Функция отображения ошибки
    function showError(message) {
        quantityError.textContent = message;
        quantityError.classList.add('show');
    }

    // Функция скрытия ошибки
    function hideError() {
        quantityError.classList.remove('show');
    }

    // Функция отображения результата
    function showResult(message) {
        resultDiv.textContent = message;
        resultDiv.classList.add('show');
    }

    // Функция скрытия результата
    function hideResult() {
        resultDiv.classList.remove('show');
    }

    // Функция расчета стоимости
    function calculatePrice() {
        // Скрываем предыдущие результаты и ошибки
        hideResult();
        hideError();

        // Проверка выбора товара
        if (!selectedProduct) {
            showError('Выберите товар!');
            return;
        }

        const quantity = quantityInput.value.trim();

        // Проверка на пустое поле
        if (quantity === '') {
            showError('Введите количество товара');
            return;
        }

        // Проверка корректности ввода количества
        if (!quantityRegex.test(quantity)) {
            showError('Введите корректное количество (целое положительное число)');
            return;
        }

        const quantityNum = parseInt(quantity, 10);
        const totalPrice = productPrice * quantityNum;

        // Форматирование числа с пробелами
        const formattedTotal = totalPrice.toLocaleString('ru-RU');
        const formattedPrice = productPrice.toLocaleString('ru-RU');

        // Отображение результата
        showResult(`Стоимость заказа: ${formattedTotal} руб\n(${quantityNum} × ${formattedPrice} руб)`);
    }

    // Функция сброса калькулятора
    function resetCalculator() {
        selectedProduct = '';
        productPrice = 0;

        // Сбрасываем выделение товаров
        productImages.forEach(function(img) {
            img.classList.remove('selected');
        });

        // Сбрасываем поле ввода
        quantityInput.value = '';

        // Очищаем результат и ошибки
        hideResult();
        hideError();

        // Фокус на поле ввода
        quantityInput.focus();
    }

    // Назначение обработчиков событий
    document.querySelector('.product-images').addEventListener('click', selectProduct);
    calculateBtn.addEventListener('click', calculatePrice);
    resetBtn.addEventListener('click', resetCalculator);

    // Обработчик для скрытия ошибки при вводе
    quantityInput.addEventListener('input', function() {
        hideError();
    });

    // Обработчик для Enter в поле ввода
    quantityInput.addEventListener('keypress', function(event) {
        if (event.key === 'Enter') {
            calculatePrice();
        }
    });

    // Фокус на поле ввода при загрузке
    quantityInput.focus();
});