import FoodCard from "./FoodCard";

const CATEGORY_LABELS = {
  breakfast: "Breakfast",
  lunch: "Lunch",
  dinner: "Dinner",
  snacks: "Snacks",
  drinks: "Drinks",
};

function FoodSelection({ foods, quantities, onQuantityChange }) {
  const categories = [...new Set(foods.map((food) => food.category))];

  return (
    <div className="space-y-6">
      {categories.map((category) => (
        <section key={category}>
          <h3 className="mb-3 text-sm font-bold uppercase tracking-wide text-gray-700">
            {CATEGORY_LABELS[category] || category}
          </h3>
          <div className="space-y-3">
            {foods
              .filter((food) => food.category === category)
              .map((food) => (
                <FoodCard
                  key={food._id}
                  food={food}
                  quantity={quantities[food._id] || 0}
                  onQuantityChange={onQuantityChange}
                />
              ))}
          </div>
        </section>
      ))}
    </div>
  );
}

export default FoodSelection;