import { select } from '../settings.js';
import SongList from './SongList.js';

class Search {
  constructor(container, songs, onPlayCallback) {
    const thisSearch = this;

    thisSearch.dom = {};
    thisSearch.dom.wrapper = container;
    thisSearch.songs = songs;
    thisSearch.onPlayCallback = onPlayCallback;

    thisSearch.getElements();
    thisSearch.populateCategories();
    thisSearch.initActions();
  }

  getElements() {
    const thisSearch = this;

    thisSearch.dom.form = document.querySelector(select.search.form);
    thisSearch.dom.input = document.querySelector(select.search.input);
    thisSearch.dom.select = document.querySelector(select.search.select);
    thisSearch.dom.resultsInfo = document.querySelector(select.search.resultsInfo);
  }

  populateCategories() {
    const thisSearch = this;

    const categories = [];

    for (const song of thisSearch.songs) {
      for (const category of song.categories) {
        if (categories.indexOf(category) === -1) {
          categories.push(category);
        }
      }
    }

    for (const category of categories) {
      const option = document.createElement('option');
      option.value = category;
      option.textContent = category;
      thisSearch.dom.select.appendChild(option);
    }
  }

  initActions() {
    const thisSearch = this;

    thisSearch.dom.form.addEventListener('submit', function(event) {
      event.preventDefault();

      const phrase = thisSearch.dom.input.value.trim().toLowerCase();
      const selectedCategory = thisSearch.dom.select.value;

      const filteredSongs = thisSearch.filterSongs(phrase, selectedCategory);

      thisSearch.dom.resultsInfo.textContent = 'We have found ' + filteredSongs.length + ' songs...';

      SongList.renderSongs(thisSearch.dom.wrapper, filteredSongs, thisSearch.onPlayCallback);
    });
  }

  filterSongs(phrase, category) {
    const thisSearch = this;

    return thisSearch.songs.filter(function(song) {
      let nameMatch = true;
      let categoryMatch = true;

      if (phrase.length > 0) {
        const titleMatch = song.title.toLowerCase().includes(phrase);
        const authorMatch = song.authorName.toLowerCase().includes(phrase);
        nameMatch = titleMatch || authorMatch;
      }

      if (category.length > 0) {
        categoryMatch = song.categories.indexOf(category) !== -1;
      }

      return nameMatch && categoryMatch;
    });
  }
}

export default Search;
