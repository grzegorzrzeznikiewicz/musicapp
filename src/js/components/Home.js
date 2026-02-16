import { select, classNames } from '../settings.js';
import SongList from './SongList.js';

class Home {
  constructor(container, songs, onPlayCallback) {
    const thisHome = this;

    thisHome.dom = {};
    thisHome.dom.wrapper = container;
    thisHome.dom.categoriesWrapper = document.querySelector(select.containerOf.categories);
    thisHome.songs = songs;
    thisHome.onPlayCallback = onPlayCallback;
    thisHome.activeCategory = null;

    thisHome.renderCategories();
    thisHome.initCategoryActions();
    thisHome.render();
  }

  getCategories() {
    const thisHome = this;

    const categories = [];

    for (const song of thisHome.songs) {
      for (const category of song.categories) {
        if (categories.indexOf(category) === -1) {
          categories.push(category);
        }
      }
    }

    return categories;
  }

  renderCategories() {
    const thisHome = this;

    const categories = thisHome.getCategories();

    for (const category of categories) {
      const link = document.createElement('a');
      link.href = '#';
      link.className = 'categories__link';
      link.textContent = category;
      link.setAttribute('data-category', category);
      thisHome.dom.categoriesWrapper.appendChild(link);
    }
  }

  initCategoryActions() {
    const thisHome = this;

    thisHome.dom.categoriesWrapper.addEventListener('click', function(event) {
      event.preventDefault();

      const clickedLink = event.target;

      if (!clickedLink.classList.contains('categories__link')) {
        return;
      }

      const clickedCategory = clickedLink.getAttribute('data-category');

      if (thisHome.activeCategory === clickedCategory) {
        thisHome.activeCategory = null;
      } else {
        thisHome.activeCategory = clickedCategory;
      }

      thisHome.updateCategoryLinks();
      thisHome.render();
    });
  }

  updateCategoryLinks() {
    const thisHome = this;

    const links = thisHome.dom.categoriesWrapper.querySelectorAll('.categories__link');

    for (const link of links) {
      const category = link.getAttribute('data-category');
      link.classList.toggle(
        classNames.categories.active,
        category === thisHome.activeCategory
      );
    }
  }

  render() {
    const thisHome = this;

    let songsToRender = thisHome.songs;

    if (thisHome.activeCategory) {
      songsToRender = thisHome.songs.filter(function(song) {
        return song.categories.indexOf(thisHome.activeCategory) !== -1;
      });
    }

    SongList.renderSongs(thisHome.dom.wrapper, songsToRender, thisHome.onPlayCallback);
  }
}

export default Home;
