fetch('https://nekos.best/api/v2/neko')
  .then(res => res.json())
  .then(data => {
    const url = data.results[0].url;
    const img = document.createElement('img');
    img.src = url;
    img.alt = 'Random neko';
    document.getElementById('neko-card').innerHTML = '';
    document.getElementById('neko-card').appendChild(img);
  })
  .catch(() => {
    document.getElementById('neko-card').innerText = 'Failed to load neko.';
  });
