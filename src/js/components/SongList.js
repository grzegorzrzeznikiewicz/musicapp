/* global GreenAudioPlayer */
import { templates } from '../settings.js';
import { utils } from '../utils.js';

class SongList {
  static renderSongs(container, songs, onPlayCallback) {
    container.innerHTML = '';

    for (const song of songs) {
      const songData = {
        id: song.id,
        authorName: song.authorName,
        title: song.title,
        filename: song.filename,
        categoriesText: song.categories.join(', '),
        ranking: song.ranking,
      };

      const generatedHTML = templates.song(songData);
      const generatedDOM = utils.createDOMFromHTML(generatedHTML);

      const titleElement = generatedDOM.querySelector('.song__title');
      if (titleElement) {
        titleElement.style.textTransform = 'uppercase';
      }

      if (onPlayCallback) {
        const audioElement = generatedDOM.querySelector('audio');
        if (audioElement) {
          audioElement.addEventListener('play', function() {
            onPlayCallback(song);
          });
        }
      }

      container.appendChild(generatedDOM);
    }

    const containerSelector = '#' + container.id + ' .player';
    const players = container.querySelectorAll('.player');

    if (players.length > 0) {
      GreenAudioPlayer.init({
        selector: containerSelector,
        stopOthersOnPlay: true,
      });
    }
  }
}

export default SongList;
