const fs = require('fs');
const menu = [
  {
    "category": "SAVOURY",
    "subtitle": "",
    "portion": "₹160",
    "items": [
      { "name": "Spiced Cottage Cheese*", "price": 160, "badge": "chef", "description": "Paneer, Makhani Sauce, Onion, Bell Pepper, Herbs", "available": true },
      { "name": "Veg. Italian*", "price": 160, "description": "Broccoli, Zucchini, Baby corn, Cheese, Herbs", "available": true },
      { "name": "Tri-Pepper*", "price": 160, "description": "3 Types of Bell Pepper, Cheese, Herbs", "available": true },
      { "name": "Kung Pao Mushroom", "price": 160, "badge": "chef", "description": "Sauté Mushroom, Kungpao Sauce, Bell Pepper", "available": true }
    ]
  },
  {
    "category": "LOADED KARTOOS",
    "subtitle": "",
    "portion": "₹200",
    "items": [
      { "name": "The Cottage Cheese Kartoos*", "price": 200, "badge": "chef", "description": "Paneer, Bell Pepper, Cheese with Fusion Sauce", "available": true },
      { "name": "Veg. Kartoos", "price": 200, "description": "Broccoli, Zucchini, Baby corn, Cheese", "available": true },
      { "name": "The Olive", "price": 200, "description": "Green & Black Olives, Jalapeno, Cheese", "available": true },
      { "name": "Triple Pepper", "price": 200, "description": "3 Types of Bell Pepper, Cheese, Herbs", "available": true }
    ]
  },
  {
    "category": "HOUSE OF ITALIAN",
    "subtitle": "",
    "portion": "",
    "items": [
      { "name": "Macroni Pasta (Red | White )", "price": 160, "description": "Tossed with signature red/white sauce, cheese & herbs.", "available": true },
      { "name": "Aglio è Olio Spaghetti", "price": 150, "badge": "chef", "description": "Tossed with garlic, olive oil, and herbs for a classic taste.", "available": true },
      { "name": "Roman Alfredo Spaghetti", "price": 160, "badge": "chef", "description": "Creamy Alfredo Sauce, Parmesan Cheese, Herbs.", "available": true },
      { "name": "Pesto Spaghetti", "price": 200, "badge": "herbs", "description": "Coated in our fresh basil pesto sauce, finished with parmesan and herbs.", "available": true }
    ]
  },
  {
    "category": "CONEWICH COLLECTION",
    "subtitle": "",
    "portion": "",
    "items": [
      { "name": "The Garden Club", "price": 160, "description": "Fresh chopped vegetable with sauce & herbs", "available": true },
      { "name": "The Cottage Cheese", "price": 160, "description": "Paneer, onion & bell pepper mix with sauce.", "available": true },
      { "name": "Chilly Cheese*", "price": 160, "badge": "chef", "description": "Chopped chilly with melted cheese.", "available": true }
    ]
  }
];
fs.writeFileSync('C:/Users/solan/.cline/data/workspaces/chat/aura/menu_part1.json', JSON.stringify(menu, null, 2));
console.log('Part 1 saved');
