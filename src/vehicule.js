"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// 2. Implémentation de la classe Car qui implémente Véhicule
class Car {
    make;
    model;
    year;
    constructor(make, model, year) {
        this.make = make;
        this.model = model;
        this.year = year;
    }
    start() {
        console.log("Le moteur de la voiture a démarré");
    }
}
// 3. Création d'une instance de Car
const maVoiture = new Car("Toyota", "Corolla", 2020);
// 4. Appel de la méthode start sur l'instance
maVoiture.start();
//# sourceMappingURL=vehicule.js.map