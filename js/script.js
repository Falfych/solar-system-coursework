const solarSystem = document.getElementById("solar-system");
const resetBtn = document.getElementById("reset-camera-btn");
const infoPanel = document.getElementById("info-panel");
const closePanelBtn = document.getElementById("close-panel-btn");

const planetTitle = document.getElementById("planet-title");
const planetType = document.getElementById("planet-type");
const planetDesc = document.getElementById("planet-desc");
const statDiameter = document.getElementById("stat-diameter");
const statTemp = document.getElementById("stat-temp");
const statDay = document.getElementById("stat-day");

const moonsSection = document.getElementById("moons-section");
const moonsList = document.getElementById("moons-list");
const moonCard = document.getElementById("moon-card");
const moonTitle = document.getElementById("moon-title");
const moonDesc = document.getElementById("moon-desc");
const closeMoonBtn = document.getElementById("close-moon-btn");

const spaceData = {
    sun: {
        name: "Солнце",
        type: "Звезда (Жёлтый карлик)",
        desc: "Центральная звезда нашей системы. Содержит 99,86% всей массы Солнечной системы и удерживает планеты гравитацией.",
        diameter: "1 392 700 км",
        temp: "+5 500 °C (поверхность)",
        day: "25,4 земных суток",
        zoom: 2.2,
        moons: {}
    },
    mercury: {
        name: "Меркурий",
        type: "Планета земной группы",
        desc: "Самая близкая к Солнцу и наименьшая планета системы. Лишена плотной атмосферы, поэтому перепады температур экстремальны.",
        diameter: "4 879 км",
        temp: "от -180 до +430 °C",
        day: "58,6 земных суток",
        zoom: 4.5,
        moons: {}
    },
    venus: {
        name: "Венера",
        type: "Планета земной группы",
        desc: "Вторая планета от Солнца с плотной атмосферой из углекислого газа и мощным парниковым эффектом. Вращается в обратную сторону.",
        diameter: "12 104 км",
        temp: "+465 °C",
        day: "243 земных суток",
        zoom: 4.2,
        moons: {}
    },
    earth: {
        name: "Земля",
        type: "Планета земной группы",
        desc: "Единственное известное небесное тело с жизнью и жидкой водой на поверхности. Защищена магнитным полем и озоновым слоем.",
        diameter: "12 742 км",
        temp: "+15 °C (средняя)",
        day: "23 ч 56 мин",
        zoom: 4.2,
        moons: {
            moon: {
                name: "Луна",
                desc: "Единственный естественный спутник Земли. Вызывает приливы и отливы в мировом океане и стабилизирует наклон земной оси."
            }
        }
    },
    mars: {
        name: "Марс",
        type: "Планета земной группы",
        desc: "«Красная планета», названная так из-за оксида железа в грунте. Здесь находится вулкан Олимп — высочайшая гора Солнечной системы.",
        diameter: "6 779 км",
        temp: "-63 °C (средняя)",
        day: "24 ч 37 мин",
        zoom: 4.4,
        moons: {
            phobos: {
                name: "Фобос",
                desc: "Крупнейший и ближайший к Марсу спутник неправильной формы. Постепенно приближается к планете."
            },
            deimos: {
                name: "Деймос",
                desc: "Внешний, более маленький спутник Марса с гладкой поверхностью, покрытой толстым слоем пыли."
            }
        }
    },
    jupiter: {
        name: "Юпитер",
        type: "Газовый гигант",
        desc: "Крупнейшая планета системы, состоящая в основном из водорода и гелия. Знаменит Большим Красным Пятном — гигантским штормом.",
        diameter: "139 820 км",
        temp: "-110 °C",
        day: "9 ч 55 мин",
        zoom: 3.0,
        moons: {
            europa: {
                name: "Европа",
                desc: "Ледяной спутник Юпитера, под поверхностью которого скрывается глобальный океан жидкой воды."
            },
            ganymede: {
                name: "Ганимед",
                desc: "Крупнейший спутник в Солнечной системе — по размерам он превосходит даже планету Меркурий."
            }
        }
    },
    saturn: {
        name: "Сатурн",
        type: "Газовый гигант",
        desc: "Шестая планета от Солнца, известная своей яркой системой колец из миллиардов частиц льда и камня.",
        diameter: "116 460 км",
        temp: "-140 °C",
        day: "10 ч 33 мин",
        zoom: 3.0,
        moons: {
            titan: {
                name: "Титан",
                desc: "Крупнейший спутник Сатурна и единственный спутник в системе с плотной атмосферой и озёрами из жидкого метана."
            }
        }
    },
    uranus: {
        name: "Уран",
        type: "Ледяной гигант",
        desc: "Седьмая планета от Солнца с бирюзовым оттенком из-за метана в атмосфере. Вращается «лёжа на боку» под углом 98 градусов.",
        diameter: "50 724 км",
        temp: "-195 °C",
        day: "17 ч 14 мин",
        zoom: 3.4,
        moons: {
            titania: {
                name: "Титания",
                desc: "Крупнейший спутник Урана и восьмой по величине спутник в Солнечной системе. Покрыт огромными разломами и каньонами."
            }
        }
    },
    neptune: {
        name: "Нептун",
        type: "Ледяной гигант",
        desc: "Самая дальняя планета Солнечной системы, где бушуют самые сильные ветры со скоростью до 2 100 км/ч.",
        diameter: "49 244 км",
        temp: "-200 °C",
        day: "16 ч 06 мин",
        zoom: 3.4,
        moons: {
            triton: {
                name: "Тритон",
                desc: "Крупнейший спутник Нептуна. Единственный крупный спутник в системе, вращающийся в обратную сторону (ретроградная орбита)."
            }
        }
    }
};

let activeTarget = null;
let currentScale = 1;
let currentX = 0;
let currentY = 0;

function openMoonCard(planetKey, moonKey) {
    const moonData = spaceData[planetKey]?.moons?.[moonKey];
    if (!moonData) return;

    moonTitle.textContent = moonData.name;
    moonDesc.textContent = moonData.desc;
    moonCard.classList.remove("hidden");

    document.querySelectorAll(".moon").forEach(moonEl => {
        moonEl.classList.toggle("active", moonEl.dataset.moon === moonKey);
    });
}

function selectPlanet(planetKey, element) {
    const data = spaceData[planetKey];
    if (!data) return;

    activeTarget = {
        element: element,
        targetScale: data.zoom
    };

    planetTitle.textContent = data.name;
    planetType.textContent = data.type;
    planetDesc.textContent = data.desc;
    statDiameter.textContent = data.diameter;
    statTemp.textContent = data.temp;
    statDay.textContent = data.day;

    moonsList.innerHTML = "";
    moonCard.classList.add("hidden");

    const moonKeys = Object.keys(data.moons);
    if (moonKeys.length > 0) {
        moonsSection.classList.remove("hidden");
        moonKeys.forEach(mKey => {
            const btn = document.createElement("button");
            btn.className = "moon-chip";
            btn.dataset.moon = mKey;
            btn.textContent = data.moons[mKey].name;
            btn.addEventListener("click", () => openMoonCard(planetKey, mKey));
            moonsList.appendChild(btn);
        });
    } else {
        moonsSection.classList.add("hidden");
    }

    infoPanel.classList.remove("hidden");
    resetBtn.classList.remove("hidden");
}

function resetCamera() {
    activeTarget = null;
    infoPanel.classList.add("hidden");
    resetBtn.classList.add("hidden");
    moonCard.classList.add("hidden");
    document.querySelectorAll(".moon").forEach(m => m.classList.remove("active"));
}

if (solarSystem) {
    document.querySelectorAll("[data-planet]").forEach(planetEl => {
        planetEl.addEventListener("click", (e) => {
            e.stopPropagation();
            selectPlanet(planetEl.dataset.planet, planetEl);
        });
    });

    document.querySelectorAll("[data-moon]").forEach(moonEl => {
        moonEl.addEventListener("click", (e) => {
            e.stopPropagation();
            const parentPlanet = moonEl.closest("[data-planet]");
            if (parentPlanet) {
                const pKey = parentPlanet.dataset.planet;
                selectPlanet(pKey, parentPlanet);
                openMoonCard(pKey, moonEl.dataset.moon);
            }
        });
    });

    resetBtn.addEventListener("click", resetCamera);
    closePanelBtn.addEventListener("click", resetCamera);
    closeMoonBtn.addEventListener("click", () => {
        moonCard.classList.add("hidden");
        document.querySelectorAll(".moon-chip").forEach(c => c.classList.remove("active"));
        document.querySelectorAll(".moon").forEach(m => m.classList.remove("active"));
    });

    let cameraSpeed = 0.025;

    function updateCamera() {
        let targetScale = 1;
        let targetX = 0;
        let targetY = 0;

        if (activeTarget) {
            targetScale = activeTarget.targetScale;
            const rect = activeTarget.element.getBoundingClientRect();
            const planetCenterX = rect.left + rect.width / 2;
            const planetCenterY = rect.top + rect.height / 2;

            const isLowHeight = window.innerHeight <= 480;
            const isMobile = window.innerWidth <= 768 && !isLowHeight;
            const screenCenterX = isMobile ? window.innerWidth / 2 : (isLowHeight ? window.innerWidth * 0.24 : (window.innerWidth - 340) / 2);
            const screenCenterY = isMobile ? (window.innerHeight - 64) * 0.35 + 64 : (isLowHeight ? (window.innerHeight + 42) / 2 : (window.innerHeight + 64) / 2);


            const deltaX = screenCenterX - planetCenterX;
            const deltaY = screenCenterY - planetCenterY;

            targetX = currentX + deltaX;
            targetY = currentY + deltaY;

            cameraSpeed += (0.065 - cameraSpeed) * 0.04;
        } else {
            cameraSpeed = 0.035;
        }

        currentScale += (targetScale - currentScale) * cameraSpeed;
        currentX += (targetX - currentX) * cameraSpeed;
        currentY += (targetY - currentY) * cameraSpeed;

        solarSystem.style.transform = `translate(${currentX}px, ${currentY}px) scale(${currentScale})`;
        requestAnimationFrame(updateCamera);
    }

    requestAnimationFrame(updateCamera);
}

const gravityGrid = document.getElementById("gravity-grid");

if (gravityGrid) {
    const jumpInput = document.getElementById("jump-input");
    const weightInput = document.getElementById("weight-input");

    const gravityBodies = [
        { name: "Луна", img: "images/moon.png", ratio: 0.165, g: "1.62 м/с²" },
        { name: "Меркурий", img: "images/mercury.png", ratio: 0.38, g: "3.70 м/с²" },
        { name: "Марс", img: "images/mars.png", ratio: 0.38, g: "3.72 м/с²" },
        { name: "Венера", img: "images/venus.png", ratio: 0.904, g: "8.87 м/с²" },
        { name: "Земля", img: "images/earth.png", ratio: 1.0, g: "9.81 м/с²" },
        { name: "Уран", img: "images/uranus.png", ratio: 0.886, g: "8.69 м/с²" },
        { name: "Сатурн", img: "images/saturn.png", ratio: 1.065, g: "10.44 м/с²" },
        { name: "Нептун", img: "images/neptune.png", ratio: 1.14, g: "11.15 м/с²" },
        { name: "Юпитер", img: "images/jupiter.png", ratio: 2.528, g: "24.79 м/с²" }
    ];

    function renderGravityCards() {
        let earthJumpCm = parseFloat(jumpInput.value);
        let earthWeightKg = parseFloat(weightInput.value);

        if (isNaN(earthJumpCm) || earthJumpCm <= 0) earthJumpCm = 50;
        if (isNaN(earthWeightKg) || earthWeightKg <= 0) earthWeightKg = 70;

        gravityGrid.innerHTML = "";
        const maxJump = earthJumpCm / 0.165;

        gravityBodies.forEach(body => {
            const newJumpCm = earthJumpCm / body.ratio;
            const newWeightKg = earthWeightKg * body.ratio;

            const jumpText = newJumpCm >= 100
                ? (newJumpCm / 100).toFixed(2) + " м"
                : Math.round(newJumpCm) + " см";

            const barPercent = Math.min(100, Math.round((newJumpCm / maxJump) * 100));

            const card = document.createElement("div");
            card.className = "gravity-card";
            card.innerHTML = `
                <div class="gravity-card-header">
                    <img src="${body.img}" alt="${body.name}">
                    <div>
                        <h3>${body.name}</h3>
                        <span class="gravity-ratio">g = ${body.g} (${Math.round(body.ratio * 100)}% от земной)</span>
                    </div>
                </div>
                <div class="gravity-results">
                    <div class="res-block">
                        <span>Высота прыжка:</span>
                        <strong class="highlight">${jumpText}</strong>
                    </div>
                    <div class="res-block">
                        <span>Ваш вес:</span>
                        <strong>${newWeightKg.toFixed(1)} кг</strong>
                    </div>
                </div>
                <div class="jump-bar-bg">
                    <div class="jump-bar-fill" style="width: ${barPercent}%"></div>
                </div>
            `;
            gravityGrid.appendChild(card);
        });
    }

    renderGravityCards();
    jumpInput.addEventListener("input", renderGravityCards);
    weightInput.addEventListener("input", renderGravityCards);
    
}

const bgMusic = document.getElementById("bg-music");
const musicBtn = document.getElementById("music-toggle-btn");

if (bgMusic && musicBtn) {
    bgMusic.volume = 0.35;

    const savedTime = parseFloat(localStorage.getItem("solarium_music_time"));
    if (!isNaN(savedTime)) {
        bgMusic.currentTime = savedTime;
    }

    function updateMusicUI(isPlaying) {
        musicBtn.classList.toggle("playing", isPlaying);
        musicBtn.textContent = isPlaying ? "🔊" : "🔇";
    }

    if (localStorage.getItem("solarium_music_playing") === "true") {
        bgMusic.play().then(() => {
            updateMusicUI(true);
        }).catch(() => {
            updateMusicUI(false);
        });
    }

    musicBtn.addEventListener("click", () => {
        if (bgMusic.paused) {
            bgMusic.play();
            localStorage.setItem("solarium_music_playing", "true");
            updateMusicUI(true);
        } else {
            bgMusic.pause();
            localStorage.setItem("solarium_music_playing", "false");
            updateMusicUI(false);
        }
    });

    window.addEventListener("beforeunload", () => {
        localStorage.setItem("solarium_music_time", bgMusic.currentTime);
    });
}

const feedbackForm = document.getElementById("feedback-form");

if (feedbackForm) {
    const fbName = document.getElementById("fb-name");
    const fbCaptchaCode = document.getElementById("fb-captcha-code");
    const fbCaptchaInput = document.getElementById("fb-captcha-input");
    const fbCheckBtn = document.getElementById("fb-check-captcha");
    const fbStatus = document.getElementById("fb-captcha-status");
    const fbSubmitBtn = document.getElementById("fb-submit-btn");

    const successBox = document.getElementById("fb-success-box");
    const successText = document.getElementById("fb-success-text");
    const resetFormBtn = document.getElementById("fb-reset-form-btn");

    let expectedAnswer = "";
    let isMathMode = false;

    function isEmpty(obj) {
        for (let key in obj) {
            return false;
        }
        return true;
    }

    function createLetterCaptcha() {
        isMathMode = false;
        const chars = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz";
        let code = "";
        for (let i = 0; i < 5; i++) {
            code += chars[Math.floor(Math.random() * chars.length)];
        }
        expectedAnswer = code;
        fbCaptchaCode.textContent = code;
        fbCaptchaInput.value = "";
        fbCaptchaInput.placeholder = "Введите код";
    }

    function createMathCaptcha() {
        isMathMode = true;
        const n = Math.floor(Math.random() * 15) + 1;
        const m = Math.floor(Math.random() * 15) + 1;
        expectedAnswer = String(n + m);
        fbCaptchaCode.textContent = `${n} + ${m} = ?`;
        fbCaptchaInput.value = "";
        fbCaptchaInput.placeholder = "Введите сумму";
    }

    createLetterCaptcha();

    fbCheckBtn.addEventListener("click", () => {
        const val = fbCaptchaInput.value.trim();
        const checkObj = {};
        if (val !== "") {
            checkObj.answer = val;
        }

        if (isEmpty(checkObj)) {
            fbStatus.style.color = "var(--bad)";
            fbStatus.textContent = "Ошибка: введите код проверки.";
            fbSubmitBtn.disabled = true;
            return;
        }

        if (checkObj.answer === expectedAnswer) {
            fbStatus.style.color = "var(--accent-cyan)";
            fbStatus.textContent = "Проверка пройдена! Кнопка отправки активна.";
            fbSubmitBtn.disabled = false;
        } else {
            fbSubmitBtn.disabled = true;
            fbStatus.style.color = "var(--bad)";
            if (!isMathMode) {
                fbStatus.textContent = "Неверный код! Решите математический пример:";
                createMathCaptcha();
            } else {
                fbStatus.textContent = "Неверный ответ! Попробуйте новый пример:";
                createMathCaptcha();
            }
        }
    });

    feedbackForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const userName = fbName.value.trim() || "Пользователь";
        successText.textContent = `Спасибо, ${userName}! Ваше обращение успешно зарегистрировано.`;
        feedbackForm.classList.add("hidden");
        successBox.classList.remove("hidden");
    });

    resetFormBtn.addEventListener("click", () => {
        feedbackForm.reset();
        fbSubmitBtn.disabled = true;
        fbStatus.textContent = "";
        createLetterCaptcha();
        successBox.classList.add("hidden");
        feedbackForm.classList.remove("hidden");
    });
}

const themeBtn = document.getElementById("theme-btn");

if (themeBtn) {
    const root = document.documentElement;

    function showThemeIcon() {
        const isLight = root.getAttribute("data-theme") === "light";
        themeBtn.textContent = isLight ? "🌙" : "☀️";
        themeBtn.setAttribute("aria-label", isLight ? "Включить тёмную тему" : "Включить светлую тему");
        themeBtn.title = isLight ? "Тёмная тема" : "Светлая тема";
    }

    themeBtn.addEventListener("click", () => {
        const toLight = root.getAttribute("data-theme") !== "light";
        if (toLight) {
            root.setAttribute("data-theme", "light");
        } else {
            root.removeAttribute("data-theme");
        }
        try {
            localStorage.setItem("solarium_theme", toLight ? "light" : "dark");
        } catch (e) {
            console.warn("Тема не сохранена", e);
        }
        showThemeIcon();
    });

    showThemeIcon();
}

const productGrid = document.getElementById("product-grid");

if (productGrid) {
    const cartPanel = document.getElementById("cart-panel");
    const cartList = document.getElementById("cart-list");
    const cartEmpty = document.getElementById("cart-empty");
    const cartTotal = document.getElementById("cart-total");
    const checkoutBtn = document.getElementById("checkout-btn");
    const orderForm = document.getElementById("order-form");
    const orderSuccess = document.getElementById("order-success");
    const orderSuccessText = document.getElementById("order-success-text");
    const orderNewBtn = document.getElementById("order-new-btn");
    const orderAddress = document.getElementById("order-address");
    const captchaCode = document.getElementById("order-captcha-code");
    const captchaInput = document.getElementById("order-captcha-input");
    const captchaCheck = document.getElementById("order-check-captcha");
    const captchaStatus = document.getElementById("order-captcha-status");
    const submitBtn = document.getElementById("order-submit-btn");

    const products = {};
    const cart = {};
    let captchaValue = "";
    let captchaPassed = false;

    productGrid.querySelectorAll(".product-card").forEach(card => {
        products[card.dataset.id] = { name: card.dataset.name, price: Number(card.dataset.price) };
    });

    function formatPrice(value) {
        return value.toLocaleString("ru-RU") + " руб.";
    }

    function getTotal() {
        return Object.keys(cart).reduce((sum, id) => sum + products[id].price * cart[id], 0);
    }

    function renderCart() {
        cartList.innerHTML = "";
        const ids = Object.keys(cart);

        ids.forEach(id => {
            const item = document.createElement("li");
            item.className = "cart-item";

            const name = document.createElement("span");
            name.className = "cart-item-name";
            name.textContent = products[id].name;

            const sum = document.createElement("span");
            sum.className = "cart-item-sum";
            sum.textContent = formatPrice(products[id].price * cart[id]);

            const info = document.createElement("span");
            info.className = "cart-item-info";
            info.textContent = cart[id] + " шт. по " + formatPrice(products[id].price);

            const removeBtn = document.createElement("button");
            removeBtn.type = "button";
            removeBtn.className = "cart-remove";
            removeBtn.textContent = "Убрать";
            removeBtn.addEventListener("click", () => {
                delete cart[id];
                renderCart();
            });

            item.append(name, sum, info, removeBtn);
            cartList.appendChild(item);
        });

        cartEmpty.classList.toggle("hidden", ids.length > 0);
        cartTotal.textContent = formatPrice(getTotal());
        checkoutBtn.disabled = ids.length === 0;

        if (ids.length === 0) {
            orderForm.classList.add("hidden");
        }
    }

    function addToCart(id) {
        if (!products[id]) return;
        cart[id] = (cart[id] || 0) + 1;
        orderSuccess.classList.add("hidden");
        renderCart();
    }

    function newCaptcha() {
        const chars = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789";
        captchaValue = "";
        for (let i = 0; i < 5; i++) {
            captchaValue += chars[Math.floor(Math.random() * chars.length)];
        }
        captchaCode.textContent = captchaValue;
        captchaInput.value = "";
        captchaPassed = false;
        submitBtn.disabled = true;
        captchaStatus.textContent = "";
    }

    productGrid.querySelectorAll(".product-card").forEach(card => {
        card.addEventListener("dragstart", (e) => {
            e.dataTransfer.setData("text/plain", card.dataset.id);
            e.dataTransfer.effectAllowed = "copy";
            card.classList.add("dragging");
        });
        card.addEventListener("dragend", () => card.classList.remove("dragging"));
        card.querySelector(".add-btn").addEventListener("click", () => addToCart(card.dataset.id));
    });

    cartPanel.addEventListener("dragover", (e) => {
        e.preventDefault();
        cartPanel.classList.add("over");
    });
    cartPanel.addEventListener("dragleave", (e) => {
        if (!cartPanel.contains(e.relatedTarget)) cartPanel.classList.remove("over");
    });
    cartPanel.addEventListener("drop", (e) => {
        e.preventDefault();
        cartPanel.classList.remove("over");
        addToCart(e.dataTransfer.getData("text/plain"));
    });

    checkoutBtn.addEventListener("click", () => {
        orderSuccess.classList.add("hidden");
        orderForm.classList.remove("hidden");
        newCaptcha();
        orderForm.scrollIntoView({ behavior: "smooth", block: "start" });
    });

    captchaCheck.addEventListener("click", () => {
        const value = captchaInput.value.trim();
        if (value === "") {
            captchaStatus.style.color = "var(--bad)";
            captchaStatus.textContent = "Введите код проверки";
            return;
        }
        if (value.toLowerCase() === captchaValue.toLowerCase()) {
            captchaPassed = true;
            submitBtn.disabled = false;
            captchaStatus.style.color = "var(--good)";
            captchaStatus.textContent = "Проверка пройдена";
        } else {
            newCaptcha();
            captchaStatus.style.color = "var(--bad)";
            captchaStatus.textContent = "Неверный код, попробуйте ещё раз";
        }
    });

    orderForm.addEventListener("submit", (e) => {
        e.preventDefault();
        if (!captchaPassed) return;
        const number = Math.floor(Math.random() * 9000) + 1000;
        orderSuccessText.textContent = "Заказ №" + number + " на сумму " + formatPrice(getTotal()) + " принят. Адрес доставки: " + orderAddress.value.trim() + ".";
        Object.keys(cart).forEach(id => delete cart[id]);
        renderCart();
        orderForm.reset();
        orderForm.classList.add("hidden");
        orderSuccess.classList.remove("hidden");
        orderSuccess.scrollIntoView({ behavior: "smooth", block: "center" });
    });

    orderNewBtn.addEventListener("click", () => {
        orderSuccess.classList.add("hidden");
        productGrid.scrollIntoView({ behavior: "smooth", block: "start" });
    });

    renderCart();
}

const quizData = [
    {
        type: 'single',
        question: 'Какая планета Солнечной системы имеет самую высокую температуру поверхности?',
        options: ['Меркурий', 'Венера', 'Марс', 'Юпитер'],
        correct: ['Венера'],
        explanation: 'Несмотря на то что Меркурий ближе к Солнцу, плотная атмосфера Венеры из углекислого газа создаёт мощный парниковый эффект — температура там достигает +465 °C.'
    },
    {
        type: 'multiple',
        question: 'Какие из перечисленных планет относятся к газовым гигантам?',
        options: ['Юпитер', 'Уран', 'Сатурн', 'Нептун'],
        correct: ['Юпитер', 'Сатурн'],
        explanation: 'Юпитер и Сатурн — классические газовые гиганты, состоящие в основном из водорода и гелия. Уран и Нептун выделяют в отдельный класс ледяных гигантов.'
    },
    {
        type: 'order',
        question: 'Расположите планеты в правильном порядке от Солнца (от ближайшей к самой далёкой):',
        items: ['Меркурий', 'Венера', 'Земля', 'Марс', 'Юпитер', 'Сатурн', 'Уран', 'Нептун'],
        explanation: 'Правильный порядок от Солнца: Меркурий, Венера, Земля, Марс, Юпитер, Сатурн, Уран, Нептун.'
    },
    {
        type: 'single',
        question: 'На какой планете находится самая высокая известная гора в Солнечной системе — вулкан Олимп?',
        options: ['Земля', 'Венера', 'Марс', 'Меркурий'],
        correct: ['Марс'],
        explanation: 'Потухший вулкан Олимп на Марсе возвышается примерно на 21,9 км над уровнем поверхности — это почти в 2,5 раза выше Эвереста.'
    },
    {
        type: 'multiple',
        question: 'У каких планет Солнечной системы вообще НЕТ естественных спутников?',
        options: ['Меркурий', 'Венера', 'Марс', 'Уран'],
        correct: ['Меркурий', 'Венера'],
        explanation: 'Меркурий и Венера — единственные планеты Солнечной системы, у которых нет ни одного спутника.'
    },
    {
        type: 'single',
        question: 'Между орбитами каких двух планет расположен Главный пояс астероидов?',
        options: ['Земли и Марса', 'Марса и Юпитера', 'Юпитера и Сатурна', 'Венеры и Земли'],
        correct: ['Марса и Юпитера'],
        explanation: 'Главный пояс астероидов находится между орбитами Марса и Юпитера, где мощная гравитация Юпитера не позволила обломкам сформировать полноценную планету.'
    },
    {
        type: 'multiple',
        question: 'Какие планеты вращаются вокруг своей оси в обратную сторону по сравнению с Землёй (ретроградное вращение)?',
        options: ['Венера', 'Марс', 'Уран', 'Сатурн'],
        correct: ['Венера', 'Уран'],
        explanation: 'Венера вращается с востока на запад, а ось вращения Урана наклонена почти на 98° («лежит на боку»), из-за чего его вращение также считается ретроградным.'
    },
    {
        type: 'single',
        question: 'Какой спутник является самым большим в Солнечной системе (он даже крупнее Меркурия)?',
        options: ['Титан', 'Луна', 'Ганимед', 'Европа'],
        correct: ['Ганимед'],
        explanation: 'Ганимед (спутник Юпитера) имеет диаметр 5 268 км, что превосходит диаметр планеты Меркурий (4 879 км).'
    },
    {
        type: 'single',
        question: 'Какая планета обладает самой низкой средней плотностью — настолько малой, что теоретически могла бы плавать в воде?',
        options: ['Юпитер', 'Сатурн', 'Уран', 'Нептун'],
        correct: ['Сатурн'],
        explanation: 'Средняя плотность Сатурна составляет около 0,687 г/см³, что меньше плотности воды (1 г/см³).'
    },
    {
        type: 'single',
        question: 'Что представляет собой Большое Красное Пятно на Юпитере?',
        options: ['Огромный кратер', 'Гигантский антициклонический шторм', 'Выход расплавленной лавы', 'Тень от спутника Ио'],
        correct: ['Гигантский антициклонический шторм'],
        explanation: 'Большое Красное Пятно — это гигантский атмосферный вихрь (шторм), который наблюдается уже несколько столетий и по размерам превосходит Землю.'
    }
];

let currentQuestionIndex = 0;
let score = 0;
let selectedAnswers = [];
let currentOrder = [];
let isAnswered = false;

const badgeEl = document.getElementById('quiz-type-badge');
const titleEl = document.getElementById('quiz-question-title');
const optionsContainer = document.getElementById('quiz-options-container');
const explanationEl = document.getElementById('quiz-explanation');
const submitBtn = document.getElementById('quiz-submit-btn');
const nextBtn = document.getElementById('quiz-next-btn');
const progressText = document.getElementById('quiz-progress-text');
const progressFill = document.getElementById('quiz-progress-fill');
const scoreBadge = document.getElementById('quiz-score-badge');

function shuffleArray(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
}

function renderQuestion() {
    isAnswered = false;
    selectedAnswers = [];
    explanationEl.classList.add('hidden');
    submitBtn.classList.remove('hidden');
    nextBtn.classList.add('hidden');
    optionsContainer.innerHTML = '';

    const q = quizData[currentQuestionIndex];
    progressText.textContent = `Вопрос ${currentQuestionIndex + 1} из ${quizData.length}`;
    progressFill.style.width = `${((currentQuestionIndex + 1) / quizData.length) * 100}%`;
    titleEl.textContent = q.question;

    if (q.type === 'single') {
        badgeEl.textContent = 'Один правильный ответ';
        renderChoiceOptions(q, false);
    } else if (q.type === 'multiple') {
        badgeEl.textContent = 'Несколько правильных ответов';
        renderChoiceOptions(q, true);
    } else if (q.type === 'order') {
        badgeEl.textContent = 'Расставьте в правильном порядке';
        currentOrder = shuffleArray(q.items);
        renderOrderList();
    }
}

function renderChoiceOptions(q, isMultiple) {
    q.options.forEach((optText) => {
        const div = document.createElement('div');
        div.className = 'quiz-option';
        div.dataset.value = optText;

        const marker = document.createElement('span');
        marker.textContent = isMultiple ? '☐' : '○';
        marker.style.color = 'var(--accent-alt)';
        marker.style.fontSize = '1.2rem';

        const label = document.createElement('span');
        label.textContent = optText;

        div.append(marker, label);

        div.addEventListener('click', () => {
            if (isAnswered) return;
            if (isMultiple) {
                if (selectedAnswers.includes(optText)) {
                    selectedAnswers = selectedAnswers.filter(item => item !== optText);
                    div.classList.remove('selected');
                    marker.textContent = '☐';
                } else {
                    selectedAnswers.push(optText);
                    div.classList.add('selected');
                    marker.textContent = '☑';
                }
            } else {
                selectedAnswers = [optText];
                document.querySelectorAll('.quiz-option').forEach(el => {
                    el.classList.remove('selected');
                    el.firstChild.textContent = '○';
                });
                div.classList.add('selected');
                marker.textContent = '●';
            }
        });

        optionsContainer.appendChild(div);
    });
}

function renderOrderList() {
    optionsContainer.innerHTML = '';
    const list = document.createElement('div');
    list.className = 'planet-order-list';

    currentOrder.forEach((planet, idx) => {
        const item = document.createElement('div');
        item.className = 'planet-order-item';

        const info = document.createElement('div');
        info.className = 'planet-order-info';
        info.innerHTML = `<span class="planet-order-num">${idx + 1}.</span> <span>${planet}</span>`;

        const btns = document.createElement('div');
        btns.className = 'planet-move-btns';

        const upBtn = document.createElement('button');
        upBtn.className = 'move-btn';
        upBtn.textContent = '↑';
        upBtn.disabled = idx === 0 || isAnswered;
        upBtn.onclick = () => movePlanet(idx, -1);

        const downBtn = document.createElement('button');
        downBtn.className = 'move-btn';
        downBtn.textContent = '↓';
        downBtn.disabled = idx === currentOrder.length - 1 || isAnswered;
        downBtn.onclick = () => movePlanet(idx, 1);

        btns.append(upBtn, downBtn);
        item.append(info, btns);
        list.appendChild(item);
    });

    optionsContainer.appendChild(list);
}

function movePlanet(index, direction) {
    if (isAnswered) return;
    const targetIndex = index + direction;
    if (targetIndex < 0 || targetIndex >= currentOrder.length) return;
    [currentOrder[index], currentOrder[targetIndex]] = [currentOrder[targetIndex], currentOrder[index]];
    renderOrderList();
}

submitBtn.addEventListener('click', () => {
    const q = quizData[currentQuestionIndex];
    if ((q.type === 'single' || q.type === 'multiple') && selectedAnswers.length === 0) {
        alert('Выберите хотя бы один вариант ответа!');
        return;
    }

    isAnswered = true;
    let isCorrect = false;

    if (q.type === 'single' || q.type === 'multiple') {
        const sortedSelected = [...selectedAnswers].sort().join('|');
        const sortedCorrect = [...q.correct].sort().join('|');
        isCorrect = sortedSelected === sortedCorrect;

        document.querySelectorAll('.quiz-option').forEach((el) => {
            el.classList.add('disabled');
            const val = el.dataset.value;
            if (q.correct.includes(val)) {
                el.classList.add('correct');
            } else if (selectedAnswers.includes(val)) {
                el.classList.add('wrong');
            }
        });
    } else if (q.type === 'order') {
        isCorrect = currentOrder.every((val, idx) => val === q.items[idx]);
        renderOrderList();
        const items = document.querySelectorAll('.planet-order-item');
        items.forEach((el, idx) => {
            el.style.borderColor = currentOrder[idx] === q.items[idx] ? '#22c55e' : '#ef4444';
        });
    }

    if (isCorrect) {
        score++;
        scoreBadge.textContent = `Счёт: ${score}`;
    }

    explanationEl.innerHTML = `<strong>${isCorrect ? '✅ Верно!' : '❌ Неверно.'}</strong> ${q.explanation}`;
    explanationEl.classList.remove('hidden');
    submitBtn.classList.add('hidden');
    nextBtn.classList.remove('hidden');
    nextBtn.textContent = currentQuestionIndex === quizData.length - 1 ? 'Показать результаты' : 'Следующий вопрос →';
});

nextBtn.addEventListener('click', () => {
    currentQuestionIndex++;
    if (currentQuestionIndex < quizData.length) {
        renderQuestion();
    } else {
        showResults();
    }
});

function showResults() {
    document.getElementById('quiz-card').classList.add('hidden');
    const resultCard = document.getElementById('quiz-result-card');
    resultCard.classList.remove('hidden');

    document.getElementById('final-score').textContent = `${score} / ${quizData.length}`;
    const rankEl = document.getElementById('final-rank');
    const commentEl = document.getElementById('final-comment');

    if (score === 10) {
        rankEl.textContent = 'Звание: Командор Солнечной системы';
        commentEl.textContent = 'Безупречный результат! Вы знаете о планетах всё.';
    } else if (score >= 7) {
        rankEl.textContent = 'Звание: Пилот межпланетного корабля';
        commentEl.textContent = 'Отличные знания! Вы уверенно ориентируетесь в космосе.';
    } else if (score >= 4) {
        rankEl.textContent = 'Звание: Кадет космической академии';
        commentEl.textContent = 'Неплохо, но есть повод заглянуть на карту системы и освежить факты.';
    } else {
        rankEl.textContent = 'Звание: Космический турист';
        commentEl.textContent = 'Самое время изучить разделы SOLARIUM и попробовать снова!';
    }
}

document.getElementById('quiz-restart-btn').addEventListener('click', () => {
    currentQuestionIndex = 0;
    score = 0;
    scoreBadge.textContent = 'Счёт: 0';
    document.getElementById('quiz-result-card').classList.add('hidden');
    document.getElementById('quiz-card').classList.remove('hidden');
    renderQuestion();
});

renderQuestion();
