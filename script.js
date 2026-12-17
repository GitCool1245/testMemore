const githubSiteUrl = 'https://username.github.io/memore';

document.body.style.display = 'flex';
document.body.style.flexDirection = 'column';
document.body.style.justifyContent = 'flex-start';
document.body.style.alignItems = 'center';
document.body.style.minHeight = '100vh';
document.body.style.margin = '0';
document.body.style.backgroundColor = '#1e1e2e';
document.body.style.fontFamily = 'sans-serif';

const title = document.createElement('h1');
title.textContent = 'Memore';
title.style.color = '#cdd6f4';
title.style.fontSize = '3rem';
title.style.marginTop = '40px';
title.style.marginBottom = '30px';
title.style.transformOrigin = 'center top';

document.body.appendChild(title);

const windowFrame = document.createElement('div');
windowFrame.style.width = '90%';
windowFrame.style.maxWidth = '560px';
windowFrame.style.backgroundColor = '#313244';
windowFrame.style.borderRadius = '12px';
windowFrame.style.boxShadow = '0 20px 40px rgba(0, 0, 0, 0.45)';
windowFrame.style.border = '1px solid #45475a';
windowFrame.style.overflow = 'hidden';

const windowBar = document.createElement('div');
windowBar.style.display = 'flex';
windowBar.style.alignItems = 'center';
windowBar.style.justifyContent = 'space-between';
windowBar.style.padding = '10px 14px';
windowBar.style.backgroundColor = '#181825';
windowBar.style.borderBottom = '1px solid #45475a';

const dotsContainer = document.createElement('div');
dotsContainer.style.display = 'flex';
dotsContainer.style.gap = '6px';

const dotColors = ['#f38ba8', '#f9e2af', '#a6e3a1'];
dotColors.forEach((color) => {
  const dot = document.createElement('span');
  dot.style.width = '12px';
  dot.style.height = '12px';
  dot.style.borderRadius = '50%';
  dot.style.backgroundColor = color;
  dotsContainer.appendChild(dot);
});

const urlLabel = document.createElement('a');
urlLabel.href = githubSiteUrl;
urlLabel.textContent = githubSiteUrl;
urlLabel.target = '_blank';
urlLabel.rel = 'noopener noreferrer';
urlLabel.style.color = '#a6adc8';
urlLabel.style.fontSize = '0.85rem';
urlLabel.style.textDecoration = 'none';
urlLabel.style.fontFamily = 'monospace';

const spacer = document.createElement('div');
spacer.style.width = '48px';

windowBar.appendChild(dotsContainer);
windowBar.appendChild(urlLabel);
windowBar.appendChild(spacer);

const searchForm = document.createElement('form');
searchForm.style.display = 'flex';
searchForm.style.gap = '10px';
searchForm.style.padding = '18px 18px 10px 18px';

const searchInput = document.createElement('input');
searchInput.type = 'text';
searchInput.placeholder = 'Enter a link or search privately...';
searchInput.style.flex = '1';
searchInput.style.padding = '12px 14px';
searchInput.style.borderRadius = '8px';
searchInput.style.border = '1px solid #585b70';
searchInput.style.backgroundColor = '#1e1e2e';
searchInput.style.color = '#cdd6f4';
searchInput.style.fontSize = '1rem';
searchInput.style.outline = 'none';

const searchButton = document.createElement('button');
searchButton.type = 'submit';
searchButton.textContent = 'Go';
searchButton.style.padding = '12px 18px';
searchButton.style.borderRadius = '8px';
searchButton.style.border = 'none';
searchButton.style.backgroundColor = '#89b4fa';
searchButton.style.color = '#1e1e2e';
searchButton.style.fontSize = '1rem';
searchButton.style.fontWeight = 'bold';
searchButton.style.cursor = 'pointer';

const statusText = document.createElement('div');
statusText.textContent = 'Ready — type a URL or search query';
statusText.style.padding = '0 18px 14px 18px';
statusText.style.fontSize = '0.82rem';
statusText.style.color = '#a6adc8';
statusText.style.fontFamily = 'monospace';

function isLikelyUrl(input) {
  if (input.includes(' ')) return false;
  const pattern = /^(https?:\/\/)?([a-z0-9-]+\.)+[a-z]{2,}(\/.*)?$/i;
  return pattern.test(input);
}

searchForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const rawInput = searchInput.value.trim();
  if (!rawInput) return;

  if (isLikelyUrl(rawInput)) {
    const normalizedUrl = /^https?:\/\//i.test(rawInput)
      ? rawInput
      : `https://${rawInput}`;
    const routedUrl = `${githubSiteUrl}?url=${encodeURIComponent(normalizedUrl)}`;
    statusText.textContent = `Opening link: ${routedUrl}`;
    window.open(routedUrl, '_blank', 'noopener,noreferrer');
  } else {
    const duckDuckGoUrl = `https://duckduckgo.com/?q=${encodeURIComponent(rawInput)}`;
    const routedSearchUrl = `${githubSiteUrl}?search=${encodeURIComponent(duckDuckGoUrl)}`;
    statusText.textContent = `DuckDuckGo search: ${routedSearchUrl}`;
    window.open(routedSearchUrl, '_blank', 'noopener,noreferrer');
  }
});

searchForm.appendChild(searchInput);
searchForm.appendChild(searchButton);
windowFrame.appendChild(windowBar);
windowFrame.appendChild(searchForm);
windowFrame.appendChild(statusText);
document.body.appendChild(windowFrame);

const maxAngle = 10;
const speed = 0.0059;

function animateSway(time) {
  const angle = Math.sin(time * speed) * maxAngle;
  title.style.transform = `rotate(${angle}deg)`;
  requestAnimationFrame(animateSway);
}

requestAnimationFrame(animateSway);
