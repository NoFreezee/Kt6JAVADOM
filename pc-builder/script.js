// База данных компонентов
const db = {
    cpu: {
        cpu1: { socket: 'LGA1700', tdp: 65, name: 'Intel Core i5-13400F', price: 25000 },
        cpu2: { socket: 'LGA1700', tdp: 125, name: 'Intel Core i7-13700K', price: 55000 },
        cpu3: { socket: 'AM5', tdp: 105, name: 'AMD Ryzen 5 7600X', price: 35000 },
        cpu4: { socket: 'AM5', tdp: 105, name: 'AMD Ryzen 7 7700X', price: 45000 },
        cpu5: { socket: 'AM5', tdp: 170, name: 'AMD Ryzen 9 7950X', price: 75000 }
    },
    mb: {
        mb1: { socket: 'LGA1700', ram: 'DDR4', form: 'mATX', name: 'MSI PRO B760M-A WiFi', price: 18000 },
        mb2: { socket: 'LGA1700', ram: 'DDR5', form: 'ATX', name: 'ASUS TUF Z790-PLUS WiFi', price: 28000 },
        mb3: { socket: 'AM5', ram: 'DDR5', form: 'mATX', name: 'MSI MAG B650M TOMAHAWK', price: 25000 },
        mb4: { socket: 'AM5', ram: 'DDR5', form: 'ATX', name: 'ASUS ROG STRIX X670E-E', price: 42000 },
        mb5: { socket: 'LGA1700', ram: 'DDR5', form: 'ATX', name: 'Gigabyte Z790 AORUS ELITE', price: 32000 }
    },
    ram: {
        ram1: { type: 'DDR4', name: 'Kingston Fury Beast 16GB', price: 8000 },
        ram2: { type: 'DDR4', name: 'Corsair Vengeance 32GB', price: 12000 },
        ram3: { type: 'DDR5', name: 'G.Skill Trident Z5 32GB', price: 16000 },
        ram4: { type: 'DDR5', name: 'Kingston Fury Renegade 32GB', price: 19000 },
        ram5: { type: 'DDR5', name: 'Corsair Dominator 64GB', price: 35000 }
    },
    gpu: {
        gpu1: { tdp: 115, len: 245, name: 'Palit RTX 4060 Dual', price: 35000 },
        gpu2: { tdp: 200, len: 260, name: 'MSI RTX 4070 VENTUS 2X', price: 55000 },
        gpu3: { tdp: 285, len: 310, name: 'ASUS RTX 4070 Ti ROG STRIX', price: 85000 },
        gpu4: { tdp: 320, len: 335, name: 'Gigabyte RTX 4080 GAMING OC', price: 115000 },
        gpu5: { tdp: 450, len: 340, name: 'MSI RTX 4090 SUPRIM X', price: 190000 }
    },
    psu: {
        psu1: { watt: 550, name: 'DeepCool PK550D', price: 6000 },
        psu2: { watt: 650, name: 'be quiet! Pure Power 12', price: 9500 },
        psu3: { watt: 750, name: 'Corsair RM750e', price: 12000 },
        psu4: { watt: 850, name: 'Seasonic Focus GX-850', price: 14500 },
        psu5: { watt: 1000, name: 'ASUS ROG Thor 1000W', price: 22000 }
    },
    case: {
        case1: { maxLen: 280, form: 'mATX', name: 'DeepCool MATREXX 55', price: 8000 },
        case2: { maxLen: 330, form: 'ATX', name: 'NZXT H5 Flow', price: 15000 },
        case3: { maxLen: 360, form: 'ATX', name: 'Lian Li O11 Dynamic', price: 25000 },
        case4: { maxLen: 200, form: 'ITX', name: 'NZXT H1 V2', price: 35000 },
        case5: { maxLen: 400, form: 'ATX', name: 'Fractal Torrent', price: 28000 }
    }
};

let config = { cpu: null, mb: null, ram: null, gpu: null, psu: null, case: null };
const cats = ['cpu', 'mb', 'ram', 'gpu', 'psu', 'case'];

document.addEventListener('DOMContentLoaded', () => {
    const catBtns = document.querySelectorAll('.cat-btn');
    const titleEl = document.getElementById('category-title');
    const items = document.querySelectorAll('.product-item');
    const catNames = { cpu: 'Процессор', mb: 'Материнская плата', ram: 'Оперативная память', gpu: 'Видеокарта', psu: 'Блок питания', case: 'Корпус' };

    // 1. Навигация по категориям
    catBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            catBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const cat = btn.dataset.cat;
            titleEl.textContent = catNames[cat];
            items.forEach(i => i.style.display = i.dataset.cat === cat ? 'flex' : 'none');
        });
    });
    catBtns[0].click();

    //Выбор компонентов
    items.forEach(item => {
        item.addEventListener('click', function() {
            const cat = this.dataset.cat;
            const id = this.dataset.id;
            if (config[cat] === id) return;
            config[cat] = id;
            document.querySelectorAll(`.product-item[data-cat="${cat}"]`).forEach(i => i.classList.remove('selected'));
            this.classList.add('selected');
            this.querySelector('.custom-radio').checked = true;
            updateAll();
        });
    });

    //Кнопка сбросить
    document.getElementById('reset-btn').addEventListener('click', () => {
        config = { cpu: null, mb: null, ram: null, gpu: null, psu: null, case: null };
        document.querySelectorAll('.product-item').forEach(i => i.classList.remove('selected'));
        document.querySelectorAll('.custom-radio').forEach(r => r.checked = false);
        updateAll();
    });

    //Аккордеон совместимости
    document.querySelector('.accordion-trigger').addEventListener('click', function() {
        const content = document.getElementById('accordion-content');
        content.classList.toggle('open');
        this.textContent = content.classList.contains('open') ? 'Скрыть детали ▲' : 'Показать детали проверки ▼';
    });

    //FAQ Аккордеон
    document.querySelectorAll('.faq-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const item = btn.parentElement;
            item.classList.toggle('active');
        });
    });

    //Форма с валидацией
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', e => {
            e.preventDefault();
            let isValid = true;
            const name = document.getElementById('c-name');
            const email = document.getElementById('c-email');

            if (name.value.trim().length < 2) { name.classList.add('error'); isValid = false; } 
            else { name.classList.remove('error'); }

            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email.value.trim())) { email.classList.add('error'); isValid = false; } 
            else { email.classList.remove('error'); }

            if (isValid) {
                alert('Вопрос отправлен! Мы ответим на почту.');
                contactForm.reset();
            }
        });
        document.querySelectorAll('.form-group input').forEach(input => {
            input.addEventListener('input', () => input.classList.remove('error'));
        });
    }

    //Обновление всего интерфейса
    function updateAll() {
        calcPrice();
        checkCompat();
        updateList();
    }

    //Подсчет цены
    function calcPrice() {
        let sum = 0;
        cats.forEach(cat => {
            const id = config[cat];
            if (id && db[cat][id]) sum += db[cat][id].price;
        });
        document.getElementById('total-price').textContent = sum.toLocaleString('ru-RU') + ' ₽';
    }

    //Обновление списка выбранных
    function updateList() {
        const list = document.getElementById('config-list');
        let html = '';
        const names = { cpu: 'Процессор', mb: 'Мат. плата', ram: 'ОЗУ', gpu: 'Видеокарта', psu: 'БП', case: 'Корпус' };
        let has = false;
        cats.forEach(cat => {
            const id = config[cat];
            if (id && db[cat][id]) {
                has = true;
                html += `<li><span>${names[cat]}</span><strong>${db[cat][id].name}</strong></li>`;
            }
        });
        list.innerHTML = has ? html : '<li class="empty-msg">Список пуст</li>';
    }

    //Проверка совместимости
    function checkCompat() {
        const badge = document.getElementById('status-badge');
        const issuesList = document.getElementById('issues-list');
        const report = document.getElementById('compat-report');
        issuesList.innerHTML = '';
        let errors = 0, warnings = 0;
        const selectedCount = Object.values(config).filter(Boolean).length;

        if (selectedCount === 0) {
            badge.textContent = 'ОЖИДАНИЕ';
            badge.className = 'status-badge';
            report.style.display = 'none';
            return;
        }
        report.style.display = 'block';

        //Сокет
        if (config.cpu && config.mb) {
            if (db.cpu[config.cpu].socket !== db.mb[config.mb].socket) {
                issuesList.innerHTML += `<li>❌ Сокет процессора (${db.cpu[config.cpu].socket}) не подходит к плате (${db.mb[config.mb].socket})</li>`;
                errors++;
            } else { issuesList.innerHTML += `<li class="success">✅ Сокеты совместимы</li>`; }
        }

        //RAM тип
        if (config.ram && config.mb) {
            if (db.ram[config.ram].type !== db.mb[config.mb].ram) {
                issuesList.innerHTML += `<li>❌ Память ${db.ram[config.ram].type} не подходит к плате (${db.mb[config.mb].ram})</li>`;
                errors++;
            } else { issuesList.innerHTML += `<li class="success">✅ Тип памяти совместим</li>`; }
        }

        //Длина видеокарты
        if (config.gpu && config.case) {
            if (db.gpu[config.gpu].len > db.case[config.case].maxLen) {
                issuesList.innerHTML += `<li>❌ Видеокарта (${db.gpu[config.gpu].len}мм) длиннее корпуса (${db.case[config.case].maxLen}мм)</li>`;
                errors++;
            } else { issuesList.innerHTML += `<li class="success">✅ Видеокарта помещается в корпус</li>`; }
        }

        //Мощность БП
        if (config.psu && (config.cpu || config.gpu)) {
            let tdp = 65;
            if (config.cpu) tdp += db.cpu[config.cpu].tdp;
            if (config.gpu) tdp += db.gpu[config.gpu].tdp;
            const recommended = Math.ceil(tdp * 1.3);
            if (db.psu[config.psu].watt < recommended) {
                issuesList.innerHTML += `<li>⚠️ Блок питания (${db.psu[config.psu].watt}W) слабоват. Рекомендуется от ${recommended}W</li>`;
                warnings++;
            } else { issuesList.innerHTML += `<li class="success">✅ Мощности блока питания достаточно</li>`; }
        }

        //Итог
        if (errors > 0) { badge.textContent = 'ЕСТЬ ОШИБКИ'; badge.className = 'status-badge error'; }
        else if (warnings > 0) { badge.textContent = 'ЕСТЬ НЮАНСЫ'; badge.className = 'status-badge warn'; }
        else if (selectedCount === 6) { badge.textContent = 'СБОРКА ГОТОВА'; badge.className = 'status-badge ok'; }
        else { badge.textContent = 'В ПРОЦЕССЕ...'; badge.className = 'status-badge'; }

        const accordionContent = document.getElementById('accordion-content');
        if (errors > 0 && !accordionContent.classList.contains('open')) {
            accordionContent.classList.add('open');
            document.querySelector('.accordion-trigger').textContent = 'Скрыть детали ▲';
        }
    }
});