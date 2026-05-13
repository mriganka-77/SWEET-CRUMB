import belgianTruffle from "@/assets/cakes/belgian-truffle.png";
import doubleFudge from "@/assets/cakes/double-fudge.png";
import mixedBerry from "@/assets/cakes/mixed-berry.png";
import tropicalFruit from "@/assets/cakes/tropical-fruit.png";
import strawberryCupcake from "@/assets/cakes/strawberry-cupcake.png";
import sprinkleCupcakes from "@/assets/cakes/sprinkle-cupcakes.png";
import rainbowBirthday from "@/assets/cakes/rainbow-birthday.png";
import classicBirthday from "@/assets/cakes/classic-birthday.png";

export type Category = "all" | "fruit" | "chocolate" | "cupcake" | "birthday";

export interface Cake {
  id: string;
  name: string;
  description: string;
  price: number;
  category: Exclude<Category, "all">;
  image: string;
}

export const categories: { id: Category; label: string }[] = [
  { id: "all", label: "All" },
  { id: "fruit", label: "Fruit Cake" },
  { id: "chocolate", label: "Chocolate Cake" },
  { id: "cupcake", label: "Cup Cake" },
  { id: "birthday", label: "Birthday Cake" },
];

export const cakes: Cake[] = [
  { id: "c1", name: "Belgian Chocolate Truffle", description: "Rich dark chocolate layers with silky ganache.", price: 649, category: "chocolate", image: belgianTruffle },
  { id: "c2", name: "Double Choco Fudge", description: "Triple-layer fudge cake with cocoa drizzle.", price: 749, category: "chocolate", image: doubleFudge },
  { id: "f1", name: "Mixed Berry Bliss", description: "Vanilla sponge topped with seasonal berries.", price: 699, category: "fruit", image: mixedBerry },
  { id: "f2", name: "Tropical Fruit Garden", description: "Light cream cake with kiwi, strawberry & blueberry.", price: 729, category: "fruit", image: tropicalFruit },
  { id: "p1", name: "Strawberry Swirl Cupcake", description: "Box of 6 vanilla cupcakes with pink buttercream.", price: 299, category: "cupcake", image: strawberryCupcake },
  { id: "p2", name: "Sprinkle Party Cupcakes", description: "Box of 12 with pastel frosting and sprinkles.", price: 549, category: "cupcake", image: sprinkleCupcakes },
  { id: "b1", name: "Rainbow Sprinkle Birthday", description: "Confetti birthday cake with candles included.", price: 899, category: "birthday", image: rainbowBirthday },
  { id: "b2", name: "Classic Vanilla Birthday", description: "Two-layer vanilla cake, customisable message.", price: 799, category: "birthday", image: classicBirthday },
];
