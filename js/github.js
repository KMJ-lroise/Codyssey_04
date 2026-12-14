(() => {
  const user = 'KMJ-lroise';
  const endpoint = `https://api.github.com/users/${user}/repos`;
  const filters = document.querySelector('#filters');
  const list = document.querySelector('#project-list');
  const status = document.querySelector('#project-status');
  const retry = document.querySelector('#retry');
  const template = document.querySelector('#project-card');
  const state = { phase: 'idle', repos: [], language: '', limited: false };
  const languageOf = repo => repo.language || '미분류';

  // 외부에서 받은 설명과 이름은 HTML로 해석하지 않는다.
  const createCard = repo => {
    const { name, description, stargazers_count, updated_at } = repo;
    const card = template.content.firstElementChild.cloneNode(true);
    const link = card.querySelector('a');
    link.href = `https://github.com/${user}/${encodeURIComponent(name)}`;
    link.textContent = name;
    card.querySelector('.description').textContent = description || '등록된 설명이 없습니다.';
    card.querySelector('.language').textContent = languageOf(repo);
    card.querySelector('.stars').textContent = `★ ${stargazers_count}`;
    const date = card.querySelector('time');
    date.dateTime = updated_at;
    date.textContent = `업데이트 ${new Date(updated_at).toLocaleDateString('ko-KR')}`;
    return card;
  };

  const render = () => {
    const { phase, language, repos, limited } = state;
    retry.hidden = phase !== 'error';
    filters.hidden = phase !== 'success';
    list.replaceChildren();
    if (phase === 'loading') status.textContent = '프로젝트를 불러오는 중…';
    if (phase === 'empty') status.textContent = '표시할 프로젝트가 없습니다.';
    if (phase === 'error') {
      status.textContent = '프로젝트를 불러올 수 없습니다.' +
        (limited ? ' GitHub API 요청이 제한되었습니다. 잠시 후 다시 시도해 주세요.' : '');
    }
    if (phase !== 'success') return;

    const visible = repos.filter(repo => !language || languageOf(repo) === language);
    filters.querySelectorAll('button').forEach(button => {
      button.setAttribute('aria-pressed', String(button.value === language));
    });
    status.textContent = `${language || '전체'} · ${visible.length}개 프로젝트`;
    list.replaceChildren(...visible.map(createCard));
  };

  const load = async () => {
    if (state.phase === 'loading') return;
    state.phase = 'loading';
    state.limited = false;
    render();
    try {
      const repos = [];
      let page = 1;
      // GitHub가 다음 페이지를 알릴 때만 추가 요청한다.
      while (true) {
        const response = await fetch(`${endpoint}?type=owner&sort=updated&per_page=100&page=${page}`, {
          signal: AbortSignal.timeout(15000)
        });
        if (!response.ok) {
          state.limited = [403, 429].includes(response.status);
          throw new Error(String(response.status));
        }
        const batch = await response.json();
        repos.push(...batch.filter(repo => !repo.fork && !repo.private &&
          repo.owner.login.toLowerCase() === user.toLowerCase()));
        if (!response.headers.get('link')?.includes('rel="next"')) break;
        page++;
      }
      state.repos = repos;
      filters.innerHTML = `<button type="button" value="">All</button>`;
      new Set(repos.map(languageOf)).forEach(language => {
        const button = document.createElement('button');
        button.type = 'button';
        button.value = language;
        button.textContent = language;
        filters.append(button);
      });
      state.phase = repos.length ? 'success' : 'empty';
    } catch {
      state.phase = 'error';
    }
    render();
  };

  filters.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    state.language = button.value;
    render();
  });
  retry.addEventListener('click', load);
  load();
})();
