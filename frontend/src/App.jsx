import { useEffect, useState } from "react";
import { Routes, Route } from "react-router";
import Header from "./components/Header.jsx";
import HomePage from "./pages/HomePage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";
import AddListingPage from "./pages/AddListingPage.jsx";
import ListingPage from "./pages/ListingPage.jsx";
import initialListings from "./data/listings.js";

function App() {
  // App remembers the listings
  const [listings, setListings] = useState(initialListings);

  function addListing(listing) {
    // A new array with the new listing
    setListings([...listings, listing]);
  }

  function deleteListing(id) {
    // A new array without the deleted listing
    setListings(listings.filter((l) => l._id !== id));
  }

  // Update the browser tab whenever listings change
  useEffect(() => {
    document.title = `ebd bn'b (${listings.length} listings)`;
  }, [listings]);

  return (
    <main>
      <Header />

      <Routes>
        <Route
          path="/"
          element={
            <HomePage
              listings={listings}
              onDelete={deleteListing}
            />
          }
        />

        <Route
          path="/listings/:id"
          element={<ListingPage listings={listings} />}
        />

        <Route
          path="/add"
          element={<AddListingPage onAdd={addListing} />}
        />

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </main>
  );
}

export default App;