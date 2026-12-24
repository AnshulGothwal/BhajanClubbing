import { getMediaUrl } from "../services/api";

function FoodCard({ food, quantity, onQuantityChange }) {
  const imageUrl = getMediaUrl(food.imageUrl);

  return (
    <article className="flex items-center gap-2 rounded-xl border border-orange-100 bg-white p-2.5 sm:gap-4 sm:p-3">
      {imageUrl ? (
        <img
          src={imageUrl}
          alt={food.name}
          loading="lazy"
          onError={(imageEvent) => {
            imageEvent.currentTarget.style.display = "none";
          }}
          className="h-12 w-12 shrink-0 rounded-lg object-cover sm:h-16 sm:w-16"
        />
      ) : (
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-orange-50 text-xl sm:h-16 sm:w-16 sm:text-2xl">
          🍽️
        </div>
      )}
      <div className="min-w-0 flex-1">
        <h4 className="truncate font-semibold text-gray-900">{food.name}</h4>
        <p className="mt-1 text-xs text-orange-700 sm:text-sm">{food.price} tokens</p>
      </div>
      <div className="flex shrink-0 items-center gap-1 sm:gap-2">
        <button
          type="button"
          onClick={() => onQuantityChange(food._id, Math.max(0, quantity - 1))}
          aria-label={`Remove one ${food.name}`}
          className="h-7 w-7 rounded-full border border-orange-200 font-semibold text-orange-700 hover:bg-orange-50 sm:h-8 sm:w-8"
        >
          −
        </button>
        <span className="w-6 text-center text-sm font-semibold" aria-live="polite">
          {quantity}
        </span>
        <button
          type="button"
          onClick={() => onQuantityChange(food._id, quantity + 1)}
          aria-label={`Add one ${food.name}`}
          className="h-7 w-7 rounded-full border border-orange-200 font-semibold text-orange-700 hover:bg-orange-50 sm:h-8 sm:w-8"
        >
          +
        </button>
      </div>
    </article>
  );
}

export default FoodCard;