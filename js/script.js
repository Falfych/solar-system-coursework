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
