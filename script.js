// Имитация загрузки сайта
document.addEventListener('DOMContentLoaded', function() {
  const loader = document.getElementById('loader');
  const content = document.getElementById('content');
  
  // Минимальное время показа лоадера (2 секунды)
  const minLoadingTime = 2000;
  const startTime = Date.now();
  
  // Функция скрытия лоадера и показа контента
  function showContent() {
    // Скрываем лоадер
    loader.classList.add('hidden');
    
    // Показываем контент
    setTimeout(() => {
      content.classList.add('visible');
    }, 300);
  }
  
  // Проверяем, прошло ли минимальное время загрузки
  function checkLoadingTime() {
    const elapsedTime = Date.now() - startTime;
    const remainingTime = minLoadingTime - elapsedTime;
    
    if (remainingTime <= 0) {
      showContent();
    } else {
      setTimeout(showContent, remainingTime);
    }
  }
  
  // Также скрываем лоадер при полной загрузке страницы
  window.addEventListener('load', checkLoadingTime);
  
  // На всякий случай, если страница уже загружена
  if (document.readyState === 'complete') {
    checkLoadingTime();
  }
});

