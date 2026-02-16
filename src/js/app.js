import { settings, select, classNames } from './settings.js';
import Home from './components/Home.js';
import Search from './components/Search.js';
import Discover from './components/Discover.js';

const app = {
  initPages: function() {
    const thisApp = this;

    thisApp.pages = document.querySelector(select.containerOf.pages).children;
    thisApp.navLinks = document.querySelectorAll(select.nav.links);

    const idFromHash = window.location.hash.replace('#/', '');

    let pageMatchingHash = thisApp.pages[0].id;

    for (const page of thisApp.pages) {
      if (page.id === idFromHash) {
        pageMatchingHash = page.id;
        break;
      }
    }

    thisApp.activatePage(pageMatchingHash);

    for (const link of thisApp.navLinks) {
      link.addEventListener('click', function(event) {
        const clickedElement = this;
        event.preventDefault();

        const id = clickedElement.getAttribute('href').replace('#', '');
        thisApp.activatePage(id);

        window.location.hash = '#/' + id;
      });
    }
  },

  activatePage: function(pageId) {
    const thisApp = this;

    for (const page of thisApp.pages) {
      page.classList.toggle(classNames.pages.active, page.id === pageId);
    }

    for (const link of thisApp.navLinks) {
      link.classList.toggle(
        classNames.nav.active,
        link.getAttribute('href') === '#' + pageId
      );
    }

    if (pageId === 'discover' && thisApp.discover) {
      thisApp.discover.render();
    }
  },

  registerPlay: function(song) {
    const thisApp = this;

    for (const category of song.categories) {
      thisApp.playHistory.push(category);
    }
  },

  initData: function() {
    const thisApp = this;

    thisApp.data = {};
    thisApp.playHistory = [];

    const songsUrl = settings.db.url + '/' + settings.db.songs;
    const authorsUrl = settings.db.url + '/' + settings.db.authors;

    Promise.all([
      fetch(songsUrl),
      fetch(authorsUrl),
    ])
      .then(function(allResponses) {
        return Promise.all(allResponses.map(function(response) {
          return response.json();
        }));
      })
      .then(function([songs, authors]) {
        thisApp.data.songs = songs;
        thisApp.data.authors = authors;

        thisApp.prepareSongData();
        thisApp.initComponents();
      });
  },

  prepareSongData: function() {
    const thisApp = this;

    for (const song of thisApp.data.songs) {
      const author = thisApp.data.authors.find(function(a) {
        return a.id === song.author;
      });
      song.authorName = author ? author.name : 'Unknown';
    }
  },

  initComponents: function() {
    const thisApp = this;

    const songListContainer = document.querySelector(select.containerOf.songList);
    const searchResultsContainer = document.querySelector(select.containerOf.searchResults);
    const discoverContainer = document.querySelector(select.containerOf.discoverSong);

    const onPlayCallback = function(song) {
      thisApp.registerPlay(song);
    };

    thisApp.home = new Home(songListContainer, thisApp.data.songs, onPlayCallback);
    thisApp.search = new Search(searchResultsContainer, thisApp.data.songs, onPlayCallback);
    const getPlayHistory = function() {
      return thisApp.playHistory;
    };

    thisApp.discover = new Discover(discoverContainer, thisApp.data.songs, onPlayCallback, getPlayHistory);
  },

  initTextTransform: function() {
    const uppercaseSelectors = [
      '.header__title',
      '.header__subtitle',
      '.nav__link',
      '.page__title',
      '.subscribe__title',
      '.subscribe__button',
      '.subscribe__album-label',
      '.search-form__button',
      '.discover__subtitle',
    ];

    const elements = document.querySelectorAll(uppercaseSelectors.join(', '));

    for (const element of elements) {
      element.style.textTransform = 'uppercase';
    }
  },

  init: function() {
    const thisApp = this;

    thisApp.initPages();
    thisApp.initData();
    thisApp.initTextTransform();
  },
};

app.init();
