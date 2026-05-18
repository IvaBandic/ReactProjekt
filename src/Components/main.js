import { Link } from 'react-router-dom';
import Selection from "../Pjesme.json";

function SelectTEMPLATE({ selections }) {
  return (
    <div className='aaa'>
      <img src={selections.cover}></img>
      <h3>{selections.title}</h3>
      <p>{selections.artist}</p>
      <p>{selections.lengthh}</p>
    </div>
  );
}

function Main() {
  return (
    <div>
      <div>
        <h2 id="selecttitle">Apollo Music</h2>
        <p className="mainpara">Stream your favorite tracks without interruptions, build playlists from our curated collections, 
          and discover new artists who match your taste. We've built a platform that respects your time and makes every 
          listen feel special. No buffering, no ads—just pure music whenever you're ready to press play. <br></br> <br></br>
          Dive into endless genres ranging from rock classics to electronic beats, with each album organized for 
          easy exploration. Our team updates our song library regularly, ensuring you always have fresh content 
          to enjoy while you commute, relax, or get creative.
        </p>
      </div>
      <br></br>
      <div>
        <p className="highlight">Our Selection!</p>
        <div className="grid-glavnastr">
          {Selection.map(s => (
            <SelectTEMPLATE key={s.songID} selections={s} />
          ))}
        </div>
        <div className='highlight'>
          <Link to="/pjesmelista">I više!</Link>
        </div>
      </div>
      <div>

      </div>
    </div>
  );
}

export default Main;
