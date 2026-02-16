/* global Handlebars */

export const select = {
  templateOf: {
    song: '#template-song',
  },
  containerOf: {
    pages: '#pages',
    songList: '#song-list',
    searchResults: '#search-results',
    discoverSong: '#discover-song',
    categories: '#categories',
  },
  nav: {
    links: '.nav__link',
  },
  search: {
    form: '.search-form',
    input: '.search-form__input',
    select: '.search-form__select',
    resultsInfo: '.search__results-info',
  },
};

export const classNames = {
  pages: {
    active: 'active',
  },
  nav: {
    active: 'active',
  },
  categories: {
    active: 'categories__link--active',
  },
};

export const settings = {
  db: {
    url: '',
    songs: 'songs',
    authors: 'authors',
  },
};

export const templates = {
  song: Handlebars.compile(document.querySelector(select.templateOf.song).innerHTML),
};
