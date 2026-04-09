import { useAppContext } from '../context/AppContext';

export default function FavouritesBar({ onSelect }) {
  const { favourites, removeFavourite } = useAppContext();

  if (!favourites.length) return null;

  return (
    <div className="favs-bar fade-in">
      <div className="section-label" style={{ marginBottom: '8px' }}>Yêu thích</div>
      <div className="favs-scroll">
        {favourites.map((fav, i) => (
          <div key={i} className="fav-chip">
            <button className="fav-chip-name" onClick={() => onSelect(fav.name)}>
              📍 {fav.name}
              {fav.country && <span className="fav-chip-country">{fav.country}</span>}
            </button>
            <button
              className="fav-chip-remove"
              onClick={(e) => { e.stopPropagation(); removeFavourite(fav.name); }}
              title="Xóa"
            >×</button>
          </div>
        ))}
      </div>
    </div>
  );
}