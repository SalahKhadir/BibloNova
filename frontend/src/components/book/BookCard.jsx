import { Link } from 'react-router-dom';
import { getFileUrl } from '../../utils/api';

const BookCard = ({ book, badge }) => {
  const category = Array.isArray(book.categories) && book.categories.length > 0
    ? (typeof book.categories[0] === 'object' ? book.categories[0].name : book.categories[0])
    : 'General';

  return (
    <Link to={`/collection/${book.id || book._id}`} className="card">
      <div
        className="card__background"
        style={{ backgroundImage: `url(${book.coverImageUrl ? getFileUrl(book.coverImageUrl) : 'https://placehold.co/400x600?text=No+Cover'})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent rounded-[24px]" />
      <div className="absolute top-0 left-0 p-6 z-10 w-full">
        <p className="text-brand-stone/80 text-sm font-semibold mb-3 tracking-widest uppercase">{category}</p>
        <h3 className="card__heading text-white text-3xl font-extrabold leading-tight">{book.title}</h3>
      </div>
      {badge && (
        <div className="absolute bottom-0 left-0 right-0 p-4 z-10">
          {badge}
        </div>
      )}
    </Link>
  );
};

export default BookCard;
