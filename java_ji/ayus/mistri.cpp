#include <iostream>
#include <string>
using namespace std;

class Vehicle {
protected:
    string brand;
    int speed;

public:
    Vehicle(string b, int s) {
        brand = b;
        speed = s;
    }

    void startEngine() {
        cout << brand << " engine started." << endl;
    }

    void stopEngine() {
        cout << brand << " engine stopped." << endl;
    }
};

class Car : public Vehicle {
private:
    int numPeople;
    int startKm;
    int endKm;

public:
    Car(string b, int s, int n) : Vehicle(b, s) {
        numPeople = n;
        startKm = 0;
        endKm = 0;
    }

    void startRide(int start) {
        startKm = start;
        cout << "Ride started at " << startKm << " km." << endl;
    }

    void endRide(int end) {
        endKm = end;
        cout << "Ride ended at " << endKm << " km." << endl;
    }

    void displayInfo() {
        int distance = endKm - startKm;
        int fare = distance * numPeople * 10;

        cout << "Car Brand: " << brand << endl;
        cout << "Speed: " << speed << " km/h" << endl;
        cout << "Passengers: " << numPeople << endl;
        cout << "Distance Travelled: " << distance << " km" << endl;
        cout << "Total Fare: ₹" << fare << endl;
    }
};

int main() {
    Car myCar("Toyota", 80, 3);
    myCar.startEngine();
    myCar.startRide(120);
    myCar.endRide(150);
    myCar.displayInfo();
    myCar.stopEngine();

    return 0;
}