// Classe qui implémente l'interface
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
// Création d'une instance de Car
var maVoiture = new Car("Toyota", "Corolla", 2022);
// Appel de la méthode start
maVoiture.start();
