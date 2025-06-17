import SearchResults from "../components/SearchResults";
import Header from "../components/Header";
import SearchBar from "../components/SearchBar";
import Footer from "../components/Footer";
import Hero from "../components/Hero";
import { Suspense } from "react";

export default function SearchResultsPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <Header />
      <Hero />
      <main className="max-w-7xl mx-auto px-4 py-8">
        <SearchBar />
        <SearchResults />
      </main>
      <Footer />
    </Suspense>
  );
}
