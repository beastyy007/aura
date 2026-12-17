const fs = require('fs');
const menu = [
  {
    "category": "RICE BOWLS",
    "subtitle": "",
    "portion": "",
    "items": [
      { "name": "Makhani Paneer Bowl*", "price": 200, "badge": "chef", "description": "Paneer tossed in Makhani gravy & serve with rice.", "available": true },
      { "name": "Schezwan Bowl", "price": 200, "badge": "spicy", "description": "Exotic Veg with Schezwan sauce serve with rice.", "available": true },
      { "name": "Kung Pao Cottage Bowl", "price": 200, "badge": "chef", "description": "Paneer tossed in Kung pao sauce & serve with rice.", "available": true },
      { "name": "Veg. Thai Curry", "price": 200, "description": "Saute mushroom with fusion gravy & serve with rice.", "available": true }
    ]
  },
  {
    "category": "CAFÉ CLASSICS",
    "subtitle": "",
    "portion": "",
    "items": [
      { "name": "Veg Cheese Burger", "price": 70, "available": true },
      { "name": "Paneer Cheese Burger", "price": 100, "available": true },
      { "name": "Sea Salt Fries", "price": 100, "available": true },
      { "name": "Peri Peri Fries", "price": 100, "available": true },
      { "name": "Cheese Poppers", "price": 100, "available": true },
      { "name": "Mug Brownie", "price": 150, "available": true },
      { "name": "Veg. Sandwich", "price": 100, "available": true },
      { "name": "Paneer Grillwich", "price": 160, "available": true },
      { "name": "Cheesy Garlic Bread", "price": 110, "badge": "NEW", "available": true },
      { "name": "Pesto Garlic Bread", "price": 160, "badge": "NEW", "available": true },
      { "name": "Italian Mushroom", "price": 180, "badge": "NEW", "available": true }
    ]
  },
  {
    "category": "CHIMNEY CAKE",
    "subtitle": "",
    "portion": "",
    "items": [
      { "name": "Chocolate Crown", "price": 120, "description": "Hungarian style chimney cake garnish with chocolate syrup.", "available": true },
      { "name": "Gold Twist", "price": 110, "description": "Original taste of Baked chimney cake.", "available": true },
      { "name": "Almond Bliss", "price": 160, "description": "Baked chimney cake garnish with roasted almonds & chocolate.", "available": true },
      { "name": "Pistachio", "price": 170, "badge": "chef", "description": "Baked chimney cake garnish with pistachio and chocolate.", "available": true }
    ]
  }
];
fs.writeFileSync('C:/Users/solan/.cline/data/workspaces/chat/aura/menu_part2.json', JSON.stringify(menu, null, 2));
console.log('Part 2 saved');
