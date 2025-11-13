(function() {
  const snowContainer = document.createElement('div');
  document.body.appendChild(snowContainer);

  function createSnowflake() {
    const snowflake = document.createElement('div');
    snowflake.classList.add('snowflake');
    snowflake.textContent = '❄';
    snowflake.style.fontSize = '30px';
    snowflake.style.left = Math.random() * 100 + 'vw';
    snowflake.style.animationDuration = (8 + Math.random() * 4) + 's';
    snowflake.style.opacity = 0.9;
    snowContainer.appendChild(snowflake);
    setTimeout(() => {
      snowflake.remove();
    }, 12000);
  }

  setInterval(createSnowflake, 200);
})();
