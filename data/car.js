class Car{
  #brand;
  #model;
  speed = 0; 
  isTrunkOpen= false ;

  constructor(carBrand, carModel){
    this.#brand= carBrand;
    this.#model = carModel;
  }
  displayInfo(){
    console.log(`Brand: ${this.#brand}, Model: ${this.#model}, Speed:${this.speed} Km/h. Trunk Info: ${this.isTrunkOpen}`)
  }
  go(){
    if(this.isTrunkOpen === false){
      this.speed +=5;
    }
    if(this.speed > 200){
      this.speed= 200;
    }
  }
  brake(){
    this.speed -= 5;
    if(this.speed < 0){
      this.speed = 0;
    }
  }
  openTrunk(){
    if(this.speed > 0){
      this.isTrunkOpen = false;
    }else{
      this.isTrunkOpen = true;
    }
  }
  closeTrunk(){
    this.isTrunkOpen = false;
  }

}

class RaceCar extends Car{ // extend keyword forms subclass
  acceleration;
   constructor(carBrand, carModel, carAcce){
     super(carBrand, carModel); // super() function calls  the parent class constructor.
     this.acceleration = carAcce ;
   }
   go(){
    this.speed += this.acceleration;
    if(this.speed >300){
      this.speed = 300;
    }
   }
   displayInfo(){
    super.displayInfo();
    console.log(`Acceleration: ${this.acceleration}`)
   }
   openTrunk(){
    console.log('Race cars do not not have trunk.')
   }
   closeTrunk(){
    console.log('Race cars do not not have trunk.')
   }
  
}
const car1= new Car('Toyota','Corolla');
const car2= new Car('Tesla','Model 3');
const raceCar = new RaceCar('McLaren','F1',20);

car1.go();
car1.brake();
car1.openTrunk();
car1.go();

car2.go();
car2.go();
car2.brake();
car2.openTrunk();

car1.displayInfo();
car2.displayInfo();

raceCar.go();
raceCar.openTrunk();
raceCar.closeTrunk();
raceCar.displayInfo();