// Définition de l'interface
interface Vehicule {
  make: string;     // marque
  model: string;    // modèle
  year: number;     // année
  start(): void;    // méthode
}

// Classe qui implémente l'interface
class Car implements Vehicule {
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

// Création d'une instance de Car
const maVoiture = new Car("Toyota", "Corolla", 2022);

// Appel de la méthode start
maVoiture.start();
