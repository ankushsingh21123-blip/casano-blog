(() => {
  const search = document.querySelector('.article-search');
  const input = document.querySelector('#article-query');
  const groups = [...document.querySelectorAll('main > .wrap > h2')].map(heading => {
    const articles = [];
    let node = heading.nextElementSibling;
    while (node?.classList.contains('card')) {
      articles.push({ node, text: node.textContent.toLowerCase() });
      node = node.nextElementSibling;
    }
    return { heading, articles };
  });

  function filter() {
    const terms = input.value.toLowerCase().trim().split(/\s+/);
    let total = 0;
    for (const { heading, articles } of groups) {
      let matches = 0;
      for (const { node, text } of articles) {
        node.hidden = !terms.every(term => text.includes(term));
        if (!node.hidden) matches++;
      }
      heading.hidden = matches === 0;
      total += matches;
    }
    document.querySelector('#article-count').textContent = total
      ? total + (total === 1 ? ' article' : ' articles')
      : 'No matches. Try fewer words or clear the search.';
  }
  input.addEventListener('input', filter);
  document.querySelector('#article-clear').addEventListener('click', () => {
    input.value = '';
    filter();
    input.focus();
  });
  filter();
  search.hidden = false;
})();
