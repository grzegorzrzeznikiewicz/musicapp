import SongList from './SongList.js';

class Discover {
  constructor(container, songs, onPlayCallback, getPlayHistory) {
    const thisDiscover = this;

    thisDiscover.dom = {};
    thisDiscover.dom.wrapper = container;
    thisDiscover.songs = songs;
    thisDiscover.onPlayCallback = onPlayCallback;
    thisDiscover.getPlayHistory = getPlayHistory;

    thisDiscover.render();
  }

  render() {
    const thisDiscover = this;

    const randomSong = thisDiscover.getRandomSong();
    SongList.renderSongs(thisDiscover.dom.wrapper, [randomSong], thisDiscover.onPlayCallback);
  }

  getMostFrequentCategory() {
    const thisDiscover = this;

    const playHistory = thisDiscover.getPlayHistory();

    if (playHistory.length === 0) {
      return null;
    }

    const categoryCounts = {};

    for (const category of playHistory) {
      if (categoryCounts[category]) {
        categoryCounts[category]++;
      } else {
        categoryCounts[category] = 1;
      }
    }

    let mostFrequent = null;
    let maxCount = 0;

    for (const category in categoryCounts) {
      if (categoryCounts[category] > maxCount) {
        maxCount = categoryCounts[category];
        mostFrequent = category;
      }
    }

    return mostFrequent;
  }

  getRandomSong() {
    const thisDiscover = this;

    const favoriteCategory = thisDiscover.getMostFrequentCategory();

    let songsPool = thisDiscover.songs;

    if (favoriteCategory) {
      const filteredSongs = thisDiscover.songs.filter(function(song) {
        return song.categories.indexOf(favoriteCategory) !== -1;
      });

      if (filteredSongs.length > 0) {
        songsPool = filteredSongs;
      }
    }

    const randomIndex = Math.floor(Math.random() * songsPool.length);
    return songsPool[randomIndex];
  }
}

export default Discover;
