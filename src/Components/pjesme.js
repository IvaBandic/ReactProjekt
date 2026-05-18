import { Link, useParams } from "react-router-dom";
import pjesme from "../Pjesme.json";


function PjesmeINDV() {
    const { songID } = useParams();
    const pjesma = pjesme.find(p => String(p.songID) === songID);

    return (
        <div>
            <div className="item-each">
                <img src={pjesma.cover} alt={pjesma.title} />
                <h2>{pjesma.title}</h2>
                <p>{pjesma.artist}</p>
                <p className="length">{pjesma.lengthh}</p>
                <p className="album">Album: {pjesma.album}</p>
                <p>{pjesma.genre}</p>
                
                {pjesma.songID > 1 && (
                    <Link to={`/pjesmelista/pjesme/${pjesma.songID - 1}`}>
                        <button className="btnPjesme"> Previous</button>
                    </Link>
                )}
                
                {pjesma.songID < pjesme.length && (
                    <Link to={`/pjesmelista/pjesme/${pjesma.songID + 1}`}>
                        <button className="btnPjesme">Next</button>
                    </Link>
                )}
            </div>

        </div>
    );
}

export default PjesmeINDV;