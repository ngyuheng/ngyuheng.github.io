async function loadData(path) {
  const response = await fetch(path);
  if (!response.ok) {
    throw new Error(`Failed to load ${path}: ${response.status} ${response.statusText}`);
  }
  const data = await response.json();
  return data;
}

function buildNavbar(jsonData) {

    // create dynamic buttons

    const { links, logo_url, logo_function, nav_title, nav_description, nav_redirect_icon_url } = jsonData.navigation;
    const navContent = document.getElementById('nav-content');
    const headerContent = document.getElementById('header-content');

    if (!navContent || !headerContent) return;

    for (const item of links) {
        navContent.innerHTML += `
            <button type="button" class="nav-button" onclick="window.location.href='${item.url}'">
                ${item.name}
            </button>
        `;
    }

    headerContent.innerHTML = `
        <button type="button" class="nav-button" onclick="${logo_function}">
            <img class="logo-icon" src="${logo_url}" style="width: 35px; height: 35px;">
            <div style="margin-left: 10px;">Ng Yu Heng</div>
        </button>
    `;
}

function buildHero(aboutData) {
    const { title, image_url, image_description, content } = aboutData;
    const hero = document.getElementById('about-hero');
    if (!hero) return;

    const heading = document.createElement('h1');
    heading.id = 'about-title';
    heading.textContent = title;

    const body = document.createElement('div');
    body.className = 'about-hero-content';

    const imageWrapper = document.createElement('div');
    imageWrapper.className = 'about-hero-image';
    const image = document.createElement('img');
    image.src = image_url;
    image.alt = image_description;
    imageWrapper.appendChild(image);

    const text = document.createElement('div');
    text.className = 'about-hero-text';
    const paragraph = document.createElement('p');
    paragraph.textContent = content;
    text.appendChild(paragraph);

    body.append(imageWrapper, text);
    hero.replaceChildren(heading, body);
}

async function mainSetup() {
    const configData = await loadData('/src/configs/main.json');
    buildNavbar(configData);
    
    const aboutData = await loadData('/src/configs/about.json');
    buildHero(aboutData);
}

mainSetup();