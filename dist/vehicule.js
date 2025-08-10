// 2. Implémentation de la classe Car qui implémente Véhicule
var Car = /** @class */ (function () {
    function Car(make, model, year) {
        this.make = make;
        this.model = model;
        this.year = year;
    }
    Car.prototype.start = function () {
        console.log("Le moteur de la voiture a démarré");
    };
    return Car;
}());
// 3. Création d'une instance de Car
var maVoiture = new Car("Toyota", "Corolla", 2020);
// 4. Appel de la méthode start sur l'instance
maVoiture.start();
