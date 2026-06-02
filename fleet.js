/* 
====Classes and Inheritance | Lesson 1=====
=======================================
    Practice: Fleet Management
=======================================
Instructions
Scenario
You’ve been hired to help a logistics company build a system to manage its fleet of
vehicles. The system should be able to:
1. Create individual vehicles with properties like type, make, model, year, and
mileage.
2. Add a method to update the mileage of a vehicle when it is used.
3. Add a method to display the details of the vehicle in a user-friendly format.
4. Instantiate multiple vehicles from the class and test your methods. 

Tasks
1. Define the Vehicle Class:
○ The constructor should include properties: type, make, model, year,
and mileage.
○ Use default values for mileage (e.g., 0).
2. Add Methods:
○ drive(distance): Increases the vehicle’s mileage by the given
distance (in kilometers or miles).
○ getDetails(): Returns a formatted string describing the vehicle’s
details.
3. Create and Use Vehicle Objects:
○ Instantiate at least three vehicle objects with different properties (e.g.,
a car, a truck, and a motorcycle).
○ Use the drive method to simulate trips and update mileage.
○ Use the getDetails method to print each vehicle’s updated
information.

*/


class Vehicle {
    constructor(type, make, model, year, mileage = 0){
        this.type = type;
        this.make = make;
        this.model = model;
        this.year = year;
        this.mileage = mileage;
    }
    drive(distance)
    {   
        let updatedMileage = this.mileage + distance;
        console.log(`\nVehicle used for this trip:  ${this.type}`);
        console.log(`${this.type}'s mileage before the trip: ${this.mileage} miles`);
        console.log(`Traveled distance during this trip:  ${distance}, miles`);
        return `Updated Mileage After Trip: ${updatedMileage} miles`;
       
    
    }
    getDetails()
    {
       return (`Vehicle Details: ${this.make} ${this.model} ${this.type} year ${this.year} has a mileage of ${this.mileage} MPG`);
    }
}
    let car = new Vehicle('SUV', 'Honda', 'CR-V Hybrid', 2025, 43 );
    let truck = new Vehicle('Truck', 'Nissan', 'Frontier', 2026);
    let motorcycle = new Vehicle('Motorcycle', 'Harley-Davidson', 'Sportster', 2025);
    console.log(`\n${car.getDetails()}\n`);
    console.log(`${truck.getDetails()}\n`);
    console.log(`${motorcycle.getDetails()}\n`);

    console.log(`\n${car.drive(250)}`);
    console.log(`\n${truck.drive(100)}`);
    console.log(`\n${motorcycle.drive(150)}\n`);
    
    
    
    
    
    
    
    
    
    
    
    
    
    