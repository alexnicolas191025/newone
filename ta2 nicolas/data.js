export const shopInfo = {
    name: "Kapeng Bartolome",
    details:{
        description: "Your daily dose of freshly brewed coffee"
    }
};

export async function fetchMenu() {
  return [
    "Chocolate Cake",
    "Croissant",
    "Blueberry Muffin",
    "Sourdough Bread"
  ];
}