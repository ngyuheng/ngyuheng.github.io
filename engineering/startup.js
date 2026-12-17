import { render } from './render.js';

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

    document.getElementById('header-content').innerHTML += `
        <Button class="nav-button" onclick="${logo_function}">
            <img class="logo-icon" src="${logo_url}" style="width: 35px; height: 35px;">
            <div style="margin-left: 10px;">Ng Yu Heng</div>
        </Button>
    `;
}

function buildProjects(jsonData) {
    const { title, description, projects } = jsonData;
    console.log(projects);

    document.getElementById('eng-projects').innerHTML += `
        <div>
            <h1>${title}</h1>
            <p>${description}</p>
            <br>
        </div>
    `;

    for (let i = 0; i < projects.length; i += 2) {
        const row = document.createElement('div');
        row.className = 'row';
        const modelViewers = [];

        for (const project of projects.slice(i, i + 2)) {
            const card = document.createElement('article');
            card.className = 'card project-card';

            const titleRow = document.createElement('div');
            titleRow.className = 'project-title';

            const title = document.createElement('h2');
            title.textContent = project.name;

            const redirect = document.createElement('a');
            redirect.className = 'project-redirect';
            redirect.href = project.redirect_url;
            redirect.target = '_blank';
            redirect.rel = 'noopener noreferrer';
            redirect.setAttribute('aria-label', `Open ${project.name}`);

            const redirectIcon = document.createElement('img');
            redirectIcon.src = project.redirect_icon;
            redirectIcon.alt = '';
            redirect.appendChild(redirectIcon);
            titleRow.append(title, redirect);

            const modelViewer = document.createElement('div');
            modelViewer.className = 'project-model-viewer';

            const modelSubtitle = document.createElement('p');
            modelSubtitle.className = 'project-model-subtitle';
            modelSubtitle.textContent = project.glb_model_description;

            const description = document.createElement('p');
            description.textContent = project.description;

            card.append(titleRow, description, modelViewer, modelSubtitle);
            row.appendChild(card);
            modelViewers.push({ element: modelViewer, path: project.glb_model });
        }

        document.getElementById('eng-projects').appendChild(row);
        for (const modelViewer of modelViewers) {
            render(modelViewer.element, modelViewer.path);
        }
    }
}

async function mainSetup() {
    const configData = await loadData('/src/configs/main.json');
    const engData = await loadData('/src/configs/engineering.json');
    console.log(configData.hero);

    console.log(engData);

    buildNavbar(configData);
    buildProjects(engData);
}   

mainSetup();