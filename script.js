document.addEventListener('DOMContentLoaded', function() {
    initCarousel();
    initCalculator();
    initClock();
    initTemperatureConverter();
    initPasswordGenerator();
    initTodoList();
});

function initCarousel() {
    const track = document.getElementById('carouselTrack');
    const container = document.getElementById('carouselContainer');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const dotsContainer = document.getElementById('carouselDots');
    const slides = track.children;
    const totalSlides = slides.length;
    let currentIndex = 0;
    let autoSlideInterval;

    for (let i = 0; i < totalSlides; i++) {
        const dot = document.createElement('button');
        dot.className = 'w-3 h-3 rounded-full bg-gray-300 transition';
        dot.addEventListener('click', function() {
            goToSlide(i);
        });
        dotsContainer.appendChild(dot);
    }

    function updateDots() {
        const dots = dotsContainer.children;
        for (let i = 0; i < dots.length; i++) {
            dots[i].className = i === currentIndex 
                ? 'w-3 h-3 rounded-full bg-blue-500 transition' 
                : 'w-3 h-3 rounded-full bg-gray-300 transition';
        }
    }

    function goToSlide(index) {
        currentIndex = index;
        track.style.transform = 'translateX(-' + (currentIndex * 100) + '%)';
        updateDots();
    }

    function nextSlide() {
        currentIndex = (currentIndex + 1) % totalSlides;
        goToSlide(currentIndex);
    }

    function prevSlide() {
        currentIndex = (currentIndex - 1 + totalSlides) % totalSlides;
        goToSlide(currentIndex);
    }

    function startAutoSlide() {
        autoSlideInterval = setInterval(nextSlide, 3000);
    }

    function stopAutoSlide() {
        clearInterval(autoSlideInterval);
    }

    nextBtn.addEventListener('click', function() {
        nextSlide();
        stopAutoSlide();
        startAutoSlide();
    });

    prevBtn.addEventListener('click', function() {
        prevSlide();
        stopAutoSlide();
        startAutoSlide();
    });

    container.addEventListener('mouseenter', stopAutoSlide);
    container.addEventListener('mouseleave', startAutoSlide);

    updateDots();
    startAutoSlide();
}

function initCalculator() {
    const display = document.getElementById('calcDisplay');
    const buttons = document.querySelectorAll('.calc-btn');
    let currentValue = '0';
    let previousValue = '';
    let operator = '';
    let shouldResetDisplay = false;

    function updateDisplay(value) {
        display.value = value;
    }

    function calculate(a, b, op) {
        const num1 = parseFloat(a);
        const num2 = parseFloat(b);
        
        switch(op) {
            case '+':
                return num1 + num2;
            case '-':
                return num1 - num2;
            case '*':
                return num1 * num2;
            case '/':
                if (num2 === 0) {
                    return 'Error';
                }
                return num1 / num2;
            default:
                return num2;
        }
    }

    buttons.forEach(function(button) {
        button.addEventListener('click', function() {
            const action = this.dataset.action;
            const value = this.dataset.value;

            if (action === 'number') {
                if (currentValue === '0' || shouldResetDisplay) {
                    currentValue = value;
                    shouldResetDisplay = false;
                } else {
                    currentValue += value;
                }
                updateDisplay(currentValue);
            }

            if (action === 'operator') {
                if (previousValue && operator && !shouldResetDisplay) {
                    const result = calculate(previousValue, currentValue, operator);
                    if (result === 'Error') {
                        currentValue = '0';
                        previousValue = '';
                        operator = '';
                        updateDisplay('Error');
                        return;
                    }
                    currentValue = String(result);
                    updateDisplay(currentValue);
                }
                previousValue = currentValue;
                operator = value;
                shouldResetDisplay = true;
            }

            if (action === 'equals') {
                if (previousValue && operator) {
                    const result = calculate(previousValue, currentValue, operator);
                    if (result === 'Error') {
                        currentValue = '0';
                        previousValue = '';
                        operator = '';
                        updateDisplay('Error');
                        return;
                    }
                    currentValue = String(result);
                    previousValue = '';
                    operator = '';
                    shouldResetDisplay = true;
                    updateDisplay(currentValue);
                }
            }

            if (action === 'clear') {
                currentValue = '0';
                previousValue = '';
                operator = '';
                shouldResetDisplay = false;
                updateDisplay('0');
            }

            if (action === 'backspace') {
                if (currentValue.length > 1) {
                    currentValue = currentValue.slice(0, -1);
                } else {
                    currentValue = '0';
                }
                updateDisplay(currentValue);
            }

            if (action === 'decimal') {
                if (shouldResetDisplay) {
                    currentValue = '0.';
                    shouldResetDisplay = false;
                } else if (!currentValue.includes('.')) {
                    currentValue += '.';
                }
                updateDisplay(currentValue);
            }

            if (action === 'percent') {
                currentValue = String(parseFloat(currentValue) / 100);
                updateDisplay(currentValue);
            }
        });
    });
}

function initClock() {
    const hoursElement = document.getElementById('hours');
    const minutesElement = document.getElementById('minutes');
    const secondsElement = document.getElementById('seconds');
    const ampmElement = document.getElementById('ampm');

    function updateClock() {
        const now = new Date();
        let hours = now.getHours();
        const minutes = now.getMinutes();
        const seconds = now.getSeconds();
        const ampm = hours >= 12 ? 'PM' : 'AM';

        hours = hours % 12;
        hours = hours ? hours : 12;

        hoursElement.textContent = hours.toString().padStart(2, '0');
        minutesElement.textContent = minutes.toString().padStart(2, '0');
        secondsElement.textContent = seconds.toString().padStart(2, '0');
        ampmElement.textContent = ampm;
    }

    updateClock();
    setInterval(updateClock, 1000);
}

function initTemperatureConverter() {
    const celsiusInput = document.getElementById('celsius');
    const fahrenheitInput = document.getElementById('fahrenheit');

    celsiusInput.addEventListener('input', function() {
        const celsius = parseFloat(this.value);
        if (!isNaN(celsius)) {
            const fahrenheit = (celsius * 9/5) + 32;
            fahrenheitInput.value = fahrenheit.toFixed(2);
        } else {
            fahrenheitInput.value = '';
        }
    });

    fahrenheitInput.addEventListener('input', function() {
        const fahrenheit = parseFloat(this.value);
        if (!isNaN(fahrenheit)) {
            const celsius = (fahrenheit - 32) * 5/9;
            celsiusInput.value = celsius.toFixed(2);
        } else {
            celsiusInput.value = '';
        }
    });
}

function initPasswordGenerator() {
    const lengthInput = document.getElementById('passwordLength');
    const uppercaseCheckbox = document.getElementById('includeUppercase');
    const lowercaseCheckbox = document.getElementById('includeLowercase');
    const numbersCheckbox = document.getElementById('includeNumbers');
    const specialCheckbox = document.getElementById('includeSpecial');
    const passwordDisplay = document.getElementById('generatedPassword');
    const generateBtn = document.getElementById('generatePassword');
    const copyBtn = document.getElementById('copyPassword');

    const uppercase = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const lowercase = 'abcdefghijklmnopqrstuvwxyz';
    const numbers = '0123456789';
    const special = '!@#$%^&*()_+-=[]{}|;:,.<>?';

    function generatePassword() {
        let chars = '';
        let password = '';
        const length = parseInt(lengthInput.value) || 12;

        if (uppercaseCheckbox.checked) chars += uppercase;
        if (lowercaseCheckbox.checked) chars += lowercase;
        if (numbersCheckbox.checked) chars += numbers;
        if (specialCheckbox.checked) chars += special;

        if (chars === '') {
            alert('Please select at least one character type!');
            return;
        }

        for (let i = 0; i < length; i++) {
            const randomIndex = Math.floor(Math.random() * chars.length);
            password += chars[randomIndex];
        }

        passwordDisplay.value = password;
    }

    function copyToClipboard() {
        const password = passwordDisplay.value;
        if (!password) {
            alert('Please generate a password first!');
            return;
        }

        navigator.clipboard.writeText(password).then(function() {
            alert('Password copied to clipboard!');
        }).catch(function() {
            passwordDisplay.select();
            document.execCommand('copy');
            alert('Password copied to clipboard!');
        });
    }

    generateBtn.addEventListener('click', generatePassword);
    copyBtn.addEventListener('click', copyToClipboard);
}

function initTodoList() {
    const todoInput = document.getElementById('todoInput');
    const addBtn = document.getElementById('addTodo');
    const todoList = document.getElementById('todoList');
    const emptyMessage = document.getElementById('todoEmpty');
    let todos = [];

    function loadTodos() {
        const saved = localStorage.getItem('todos');
        if (saved) {
            todos = JSON.parse(saved);
            renderTodos();
        }
    }

    function saveTodos() {
        localStorage.setItem('todos', JSON.stringify(todos));
    }

    function generateId() {
        return Date.now().toString(36) + Math.random().toString(36).substr(2);
    }

    function renderTodos() {
        todoList.innerHTML = '';
        
        if (todos.length === 0) {
            emptyMessage.style.display = 'block';
        } else {
            emptyMessage.style.display = 'none';
        }

        todos.forEach(function(todo) {
            const li = document.createElement('li');
            li.className = 'flex items-center gap-3 bg-gray-50 p-3 rounded-lg';
            li.dataset.id = todo.id;

            const checkbox = document.createElement('input');
            checkbox.type = 'checkbox';
            checkbox.checked = todo.completed;
            checkbox.className = 'w-5 h-5 text-teal-500 cursor-pointer';
            checkbox.addEventListener('change', function() {
                toggleComplete(todo.id);
            });

            const text = document.createElement('span');
            text.className = 'flex-1 text-gray-700' + (todo.completed ? ' task-completed' : '');
            text.textContent = todo.text;

            const editBtn = document.createElement('button');
            editBtn.className = 'bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded transition text-sm';
            editBtn.textContent = 'Edit';
            editBtn.addEventListener('click', function() {
                editTodo(todo.id);
            });

            const deleteBtn = document.createElement('button');
            deleteBtn.className = 'bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded transition text-sm';
            deleteBtn.textContent = 'Delete';
            deleteBtn.addEventListener('click', function() {
                deleteTodo(todo.id);
            });

            li.appendChild(checkbox);
            li.appendChild(text);
            li.appendChild(editBtn);
            li.appendChild(deleteBtn);
            todoList.appendChild(li);
        });
    }

    function addTodo() {
        const text = todoInput.value.trim();
        if (!text) {
            alert('Please enter a task!');
            return;
        }

        const newTodo = {
            id: generateId(),
            text: text,
            completed: false
        };

        todos.push(newTodo);
        saveTodos();
        renderTodos();
        todoInput.value = '';
    }

    function deleteTodo(id) {
        todos = todos.filter(function(todo) {
            return todo.id !== id;
        });
        saveTodos();
        renderTodos();
    }

    function editTodo(id) {
        const todo = todos.find(function(t) {
            return t.id === id;
        });
        
        if (!todo) return;

        const newText = prompt('Edit task:', todo.text);
        if (newText !== null && newText.trim() !== '') {
            todo.text = newText.trim();
            saveTodos();
            renderTodos();
        }
    }

    function toggleComplete(id) {
        const todo = todos.find(function(t) {
            return t.id === id;
        });
        
        if (todo) {
            todo.completed = !todo.completed;
            saveTodos();
            renderTodos();
        }
    }

    addBtn.addEventListener('click', addTodo);
    
    todoInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            addTodo();
        }
    });

    loadTodos();
}
