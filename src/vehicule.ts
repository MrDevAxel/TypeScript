// 1. Définition de l'interface Véhicule
interface Véhicule {
  make: string;
  model: string;
  year: number;
  start(): void;
}

// 2. Implémentation de la classe Car qui implémente Véhicule
class Car implements Véhicule {
  make: string;
  model: string;
  year: number;

  constructor(make: string, model: string, year: number) {
    this.make = make;
    this.model = model;
    this.year = year;
  }

  start(): void {
    console.log("Le moteur de la voiture a démarré");
  }
}

// 3. Création d'une instance de Car
const maVoiture = new Car("Toyota", "Corolla", 2020);

// 4. Appel de la méthode start sur l'instance
maVoiture.start();
