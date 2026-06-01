import Navbar from "./components/Navbar";
import CarCard from "./components/CarCard";
import Profile from "./components/Profile";
import Contact from "./components/Contact";
import About from "./components/About";

function App() {
  const cars = [
    { name: "BMW", model: "X5", color: "Black", price: "$50,000" },
    { name: "Audi", model: "A6", color: "White", price: "$45,000" },
    { name: "Tesla", model: "Model S", color: "Red", price: "$70,000" },
    { name: "Toyota", model: "Corolla", color: "Silver", price: "$25,000" },
    { name: "Honda", model: "Civic", color: "Blue", price: "$28,000" },
    { name: "Kia", model: "Sportage", color: "Gray", price: "$30,000" },
    { name: "Hyundai", model: "Elantra", color: "White", price: "$27,000" },
    { name: "Suzuki", model: "Swift", color: "Black", price: "$20,000" },
    { name: "Ferrari", model: "488", color: "Yellow", price: "$250,000" },
    { name: "Lamborghini", model: "Huracan", color: "Green", price: "$300,000" },
  ];

  return (
    <>
      <Navbar />

      <h2>Home Section</h2>
      <div className="cars-container">
        {cars.map((car, index) => (
          <CarCard
            key={index}
            name={car.name}
            model={car.model}
            color={car.color}
            price={car.price}
          />
        ))}
      </div>

      <Profile />
      <Contact />
      <About />
    </>
  );
}

export default App;