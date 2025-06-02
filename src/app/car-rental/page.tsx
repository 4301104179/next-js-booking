// import CarRentalHeader from "../components/CarRentalPage/CarRentalHeader";
import CarRentalHero from "../components/CarRentalPage/CarRentalHero";
import CarRentalSearch from "../components/CarRentalPage/CarRentalSearch";
import CarListings from "../components/CarRentalPage/CarListings";
import CarRentalGenius from "../components/CarRentalPage/CarRentalGenius";
import CarRentalBenefits from "../components/CarRentalPage/CarRentalBenefits";
import CarRentalFAQ from "../components/CarRentalPage/CarRentalFAQ";
import CarRentalLinks from "../components/CarRentalPage/CarRentalLinks";
import CarRentalFooter from "../components/CarRentalPage/CarRentalFooter";
import Header from "../components/Header";

const mockCars = [
  {
    id: "1",
    title: "Ford Fiesta",
    type: "economy",
    image:
      "https://tse2.mm.bing.net/th?id=OIP.BxBRjwRJfwPhg7Dpx3EJUQHaEK&pid=Api&P=0&h=180",
    alt: "Red Ford Fiesta",
    details: "Economy Car - Ideal for city driving",
    specs: { seats: "5 Seats", transmission: "Manual", fuel: "Petrol" },
    price: "$29 / day",
  },
  {
    id: "2",
    title: "Toyota Corolla",
    type: "compact",
    image:
      "https://tse4.mm.bing.net/th?id=OIP.tnnqUFtirO6zQftGRd3iBgHaE8&pid=Api&P=0&h=180",
    alt: "White Toyota Corolla",
    details: "Compact Car - Reliable and fuel efficient",
    specs: { seats: "5 Seats", transmission: "Automatic", fuel: "Petrol" },
    price: "$35 / day",
  },
  {
    id: "3",
    title: "Nissan X-Trail",
    type: "suv",
    image:
      "https://s2.paultan.org/image/2016/01/X-Trail-Impul_Front-e1452068808247.jpg",
    alt: "Gray Nissan X-Trail SUV",
    details: "SUV - Spacious and comfortable",
    specs: { seats: "7 Seats", transmission: "Automatic", fuel: "Diesel" },
    price: "$50 / day",
  },
  {
    id: "4",
    title: "BMW 7 Series",
    type: "luxury",
    image:
      "https://tse4.mm.bing.net/th?id=OIP.R0O2X7d7fQpkoaoit-WwwgHaDV&pid=Api&P=0&h=180",
    alt: "Black BMW luxury sedan",
    details: "Luxury Car - Premium comfort and style",
    specs: { seats: "5 Seats", transmission: "Automatic", fuel: "Petrol" },
    price: "$120 / day",
  },
];

export default function CarRentalPage() {
  return (
    <div>
      {/* <CarRentalHeader /> */}
      <Header activeTab="car-rental" />
      <main>
        <CarRentalHero />
        <CarRentalSearch cars={mockCars} />
        <CarListings cars={mockCars} />
        <CarRentalGenius />
        <CarRentalBenefits />
        <CarRentalFAQ />
        <CarRentalLinks />
        <CarRentalFooter />
      </main>
    </div>
  );
}
