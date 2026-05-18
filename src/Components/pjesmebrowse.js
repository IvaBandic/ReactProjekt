import React from 'react';
import { Link } from 'react-router-dom';
import { useState } from 'react';
import Tracks from '../Pjesme.json';

class DataTemplate extends React.Component {
  render() {
    const { track } = this.props;
    return (
      <Link to={`/pjesmelista/pjesme/${track.songID}`}>
        <div className="pjesmeitem">
          <img src={track.cover}></img>
          <h2>{track.title}</h2>
          <h3>{track.artist}</h3>
          <p>{track.lengthh}</p>
          <p className="albuMdesc">From the album <span className="albumName">{track.album}</span></p>
        </div>
      </Link>
    )
  }
}

function Pjesme() {
  const genres = ["all", "Rock", "Pop", "Hip hop", "Soul"] 
  const [selectedType, setSelectedType] = useState("all");
  const displayed = selectedType === "all"
  ? Tracks
  : Tracks.filter(chTrack => chTrack.genre === selectedType);
  return (
    <div className="pjesmegrid">
      {genres.map(genre => (
        <button key={genre} onClick={() => setSelectedType(genre)} className="typeButts">
          {genre}
        </button>
      ))}
      {displayed.map(chTrack => (
        <Link to={`/pjesmelista/pjesme/${chTrack.songID}`}>
            <DataTemplate key={chTrack.songID} track={chTrack} />
          </Link>
      ))}
    </div>
  )
}

export default Pjesme;