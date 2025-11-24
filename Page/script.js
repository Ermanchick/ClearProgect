document.addEventListener('DOMContentLoaded', () => {
  const FirstButton = document.getElementById('FirstButton');
  const SecondButton = document.getElementById('SecondButton');
  const FirdButton = document.getElementById('FirdButton');
  const FourthButton = document.getElementById('FourthButton');
  const FifthButton = document.getElementById('FifthButton');
  const SixthButton = document.getElementById('SixthButton');
  const SeventhButton = document.getElementById('SeventhButton');
  const blockContainer = document.getElementById('BoxContainer');
  const searchInput = document.getElementById('searchInput');
  const clearSearchs = document.getElementById('clearSearch');

  if (FirstButton) {
    FirstButton.addEventListener('click', () => {
      window.location.href = 'PageRose.html';
    });
  }
  if (SecondButton) {
    SecondButton.addEventListener('click', () => {
      window.location.href = 'PageHrizantem.html';
    });
  }
  if (FirdButton) {
    FirdButton.addEventListener('click', () => {
      window.location.href = 'PageLilya.html';
    });
  }
  if (FourthButton) {
    FourthButton.addEventListener('click', () => {
      window.location.href = 'PageTulips.html';
    });
  }
  if (FifthButton) {
    FifthButton.addEventListener('click', () => {
      window.location.href = 'PageGypsophila.html';
    });
  }
  if (SixthButton) {
    SixthButton.addEventListener('click', () => {
      window.location.href = 'PageChamomile.html';
    });
  }
  if (SeventhButton) {
    SeventhButton.addEventListener('click', () => {
      window.location.href = 'PageGladioli.html';
    });
  }

  function SearchBlock() {
    const searchTrim = searchInput.value.trim().toLowerCase();
    const blocks = document.querySelectorAll('.Box');
    let hasResults = false;

    blocks.forEach((block) => {
      const flowerName = block.getAttribute('data-flower').toLowerCase();

      if (searchTrim === '' || flowerName.includes(searchTrim)) {
        block.style.display = 'flex';
        hasResults = true;
      } else {
        block.style.display = 'none';
      }
    });

    showNoResultsMessage(!hasResults && searchTrim !== '');
  }

  function showNoResultsMessage(show) {
    let message = document.querySelector('.no-result');
    if (show && !message) {
      message = document.createElement('div');
      message.className = 'no-result';
      message.textContent = 'Ошибка, ничего не найдено...';
      blockContainer.appendChild(message);
    } else if (!show && message) {
      message.remove();
    }
  }

  function clearSearch() {
    searchInput.value = '';
    SearchBlock();
    searchInput.focus();
  }

  searchInput.addEventListener('input', SearchBlock);
  clearSearchs.addEventListener('click', clearSearch);
  searchInput.addEventListener('keypress', function (e) {
    if (e.key === 'Enter') {
      SearchBlock();
    }
  });
  searchInput.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      clearSearch();
    }
  });
});
