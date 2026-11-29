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

            // Плавно разгоняем камеру от 0.025 до 0.065, чтобы не было резкого рывка в начале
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
            fbStatus.style.color = "#ff7675";
            fbStatus.textContent = "Ошибка: введите код проверки.";
            fbSubmitBtn.disabled = true;
            return;
        }

        if (checkObj.answer === expectedAnswer) {
            fbStatus.style.color = "#00f2fe";
            fbStatus.textContent = "Проверка пройдена! Кнопка отправки активна.";
            fbSubmitBtn.disabled = false;
        } else {
            fbSubmitBtn.disabled = true;
            fbStatus.style.color = "#ff7675";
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

