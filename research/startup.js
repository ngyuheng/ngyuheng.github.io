async function loadData(path) {
    const response = await fetch(path);
    const data = await response.json();
    console.log(data);
    return data;
}

function buildNavbar(jsonData) {
    const {
        links,
        logo_url,
        logo_function,
    } = jsonData.navigation;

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

    document.getElementById('research-projects').innerHTML += `
        <div>
            <h1>${title}</h1>
            <p>${description}</p>
            <br>
        </div>
    `;

    for (let i = 0; i < projects.length; i += 2) {
        const row = document.createElement('div');
        row.className = 'row';

        for (const project of projects.slice(i, i + 2)) {
            const card = document.createElement('article');
            card.className = 'card project-card';

            const titleRow = document.createElement('div');
            titleRow.className = 'project-title';

            const projectTitle = document.createElement('h2');
            projectTitle.textContent = project.name;

            const fileButton = document.createElement('button');
            fileButton.type = 'button';
            fileButton.className = 'project-redirect';
            fileButton.disabled = !project.file_url;
            fileButton.setAttribute('aria-label', `Open ${project.name}`);
            if (project.file_url) {
                fileButton.addEventListener('click', () => {
                    window.open(project.file_url, '_blank', 'noopener,noreferrer');
                });
            }

            const redirectIcon = document.createElement('img');
            redirectIcon.src = project.redirect_icon;
            redirectIcon.alt = '';
            fileButton.appendChild(redirectIcon);
            titleRow.append(projectTitle, fileButton);

            const projectDescription = document.createElement('p');
            projectDescription.textContent = project.description;

            const imageContainer = document.createElement('div');
            imageContainer.className = 'project-image-container';

            const projectImage = document.createElement('img');
            projectImage.className = 'project-image';
            projectImage.src = project.image_url;
            projectImage.alt = project.image_description;
            imageContainer.appendChild(projectImage);

            const imageSubtitle = document.createElement('p');
            imageSubtitle.className = 'project-image-subtitle';
            imageSubtitle.textContent = project.image_description;

            card.append(titleRow, projectDescription, imageContainer, imageSubtitle);
            row.appendChild(card);
        }

        document.getElementById('research-projects').appendChild(row);
    }
}

async function mainSetup() {
    const configData = await loadData('/src/configs/main.json');
    const researchData = await loadData('/src/configs/research.json');

    buildNavbar(configData);
    buildProjects(researchData);
}

mainSetup();
