import React, { useEffect, useState } from 'react';
import './quickSearch.css';
import QuickDisplay from './QuickDisplay';

// const base_url = "http://localhost:5000";
const base_url = "http://localhost:5000";

function QuickSearch() {
  const [mealType, setMealType] = useState([]);

  useEffect(() => {
    fetch(`${base_url}/quickSearch`)
      .then((res) => res.json())
      .then((data) => setMealType(data))
      .catch((err) => console.error("Error fetching meal types:", err));
  }, []);

  return (
    <div id="quickSearch">
      <span id="QuickSearchHeader">
        Quick Search
      </span>
      <span id="QuickSubbleader">
        Find Restaurant By MealType
      </span>

      <div>
        <QuickDisplay mealData={mealType} />
      </div>
    </div>
  );
}

export default QuickSearch;


