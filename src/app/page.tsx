import Header from "../app/components/Header";
import Footer from "../app/components/Footer";
import Hero from "../app/components/Hero";
import PopularDestinations from "../app/components/PopularDestinations";
import AccommodationTypes from "../app/components/AccommodationTypes";
import UniqueAccommodation from "../app/components/UniqueAccommodation";
import SearchBar from "../app/components/SearchBar";
import QuickBooking from "../app/components/QuickBooking";
import MoreBookingInfo from "../app/components/MoreBookingInfo";
import ExploreVietnam from "../app/components/ExploreVietnam";
import Promotions from "../app/components/Promotions";

export default function HomePage() {
  return (
    <div>
      {/* <Header /> */}
      <Header activeTab="home" />
      <Hero />
      <SearchBar />
      <Promotions />
      <AccommodationTypes />
      <UniqueAccommodation />
      <QuickBooking />
      <PopularDestinations />
      <ExploreVietnam />
      <MoreBookingInfo />
      <Footer />
    </div>
  );
}
