// script to read the config files and build the website

async function loadData(path) {
  const response = await fetch(path);
  const data = await response.json();
  console.log(data);
  return data;
}

function buildNavbar(jsonData) {

    // create dynamic buttons

    const { links, logo_url, logo_function, nav_title, nav_description, nav_redirect_icon_url } = jsonData.navigation;
    console.log(links);

    for (const item of links) {
        document.getElementById('nav-content').innerHTML += `
            <Button class="nav-button" onclick="window.location.href='${item.url}'">
                ${item.name}
            </Button>
        `;
    }


    // static button for dark mode toggle and logo
    // document.getElementById('nav-content').innerHTML += `
    //     <Button class="nav-button" onclick="${dark_mode_function}">
    //         <img class="toggle-icon" src="${dark_mode_icon_url}">
    //     </Button>
    // `;

    document.getElementById('header-content').innerHTML += `
        <Button class="nav-button" onclick="${logo_function}">
            <img class="logo-icon" src="${logo_url}" style="width: 35px; height: 35px;">
            <div style="margin-left: 10px;">Ng Yu Heng</div>
        </Button>
    `;
}

function buildHero(jsonData) {
    const { title, subtitle, buttonText, buttonClass, buttonFunction, subSubtitle} = jsonData.hero;
    console.log(title, subtitle, buttonText, buttonClass, buttonFunction, subSubtitle);

    document.getElementById('hero').innerHTML = `
        <h1>${title}</h1>
        <p>${subtitle}</p>
        <div><button class="${buttonClass}" onclick="${buttonFunction}">${buttonText}</button></div>
        <div class="skills">${subSubtitle}</div>
    `;
}

function buildNavigation(jsonData) {
    const { links, logo_url, logo_function, nav_title, nav_description, nav_redirect_icon_url } = jsonData.navigation;
    console.log(links);

    document.getElementById('navigation').innerHTML = `
        <div>
            <h1>${nav_title}</h1>
            <p class="navigation-subtitle">${nav_description}</p>
            <br>
        </div>
    `;

    // for every two links, create a row of buttons
    for (let i = 0; i < links.length; i += 2) {
        const link1 = links[i];
        const link2 = links[i + 1];
        document.getElementById('navigation').innerHTML += `
            <div class="row">
                <button type="button" class="card" onclick="window.location.href='${link1.url}'" style="text-align: center;">
                        <h1 style="margin: 0.2em 0 1em 0;">${link1.name}</h1>
                        <p style="margin: 1em 0 0 0;">${link1.description}</p>
                        <img src="${link1.image_url}" alt="${link1.image_description}" style="width: ${link1.image_width}; margin-top: 1em;">
                        <p class="navigation-image-subtitle">${link1.image_description}</p>
                </button>
                ${link2 ? `
                    <button type="button" class="card" onclick="window.location.href='${link2.url}'" style="text-align: center;">
                        <h1 style="margin: 0.2em 0 1em 0;">${link2.name}</h1>
                        <p style="margin: 1em 0 0 0;">${link2.description}</p>
                        <img src="${link2.image_url}" alt="${link2.image_description}" style="width: ${link2.image_width}; margin-top: 1em;">
                        <p class="navigation-image-subtitle">${link2.image_description}</p>
                    </button>
                ` : ''}
            </div>
        `;
    }

}

async function mainSetup() {
    const configData = await loadData('/src/configs/main.json');
    // console.log(configData.hero);

    buildNavbar(configData);
    buildHero(configData);
    buildNavigation(configData);
}   

mainSetup();