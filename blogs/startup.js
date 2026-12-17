async function loadData(path) {
  const response = await fetch(path);
  const data = await response.json();
  console.log(data);
  return data;
}

function buildNavbar(jsonData) {
    const { links, logo_url } = jsonData.navigation;
    const navContent = document.getElementById('nav-content');
    const headerContent = document.getElementById('header-content');

    for (const item of links) {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'nav-button';
        button.textContent = item.name;
        button.addEventListener('click', () => {
            window.location.href = item.url;
        });
        navContent.appendChild(button);
    }

    const logoButton = document.createElement('button');
    logoButton.type = 'button';
    logoButton.className = 'nav-button';
    logoButton.setAttribute('aria-label', 'Home');
    logoButton.addEventListener('click', () => {
        window.location.href = '/';
    });

    const logo = document.createElement('img');
    logo.className = 'logo-icon';
    logo.src = logo_url;
    logo.alt = '';
    logo.style.width = '35px';
    logo.style.height = '35px';

    const name = document.createElement('div');
    name.style.marginLeft = '10px';
    name.textContent = 'Ng Yu Heng';

    logoButton.append(logo, name);
    headerContent.appendChild(logoButton);
}

async function mainSetup() {
    const header = document.getElementById('header-content').closest('header');
    const configData = header.dataset.navigationConfig
        ? JSON.parse(header.dataset.navigationConfig)
        : await loadData('/src/configs/main.json');
    buildNavbar(configData);
    document.dispatchEvent(new Event('portfolio-header-ready'));
}   

mainSetup();