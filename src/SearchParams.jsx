import { useState, useEffect } from "react";
import petsData from "../api/pets.json";
import Pet from "../src/Pet";

const ANIMALS = ["bird", "cats", "dogs", "rabbit", "reptiles"];
const BREEDS = {
  dogs: ["Golden Retriever", "German Shepherd", "Labrador", "Beagle"],
  cats: ["Persian", "Siamese"],
};

const SearchParams = () => {
  const [location, setLocation] = useState("");
  const [animal, setAnimal] = useState("");
  const [breed, setBreed] = useState("");
  const [pets, setPets] = useState(petsData.animals);

  const breeds = BREEDS[animal] || [];
  //   async function requestPets() {
  //     const response = await fetch("https://api.thecatapi.com/v1/breeds");
  //     const data = await response.json();
  //     console.log(data.message);
  //   }

  useEffect(() => {
    let filteredPets = petsData.animals;
    if (animal) {
      filteredPets = filteredPets.filter((p) => p.animal === animal);
    }
    if (breed) {
      filteredPets = filteredPets.filter((p) => p.breed === breed);
    }
    if (location) {
      filteredPets = filteredPets.filter((p) =>
        p.location.toLowerCase().includes(location.toLowerCase())
      );
    }
    setPets(filteredPets);
  }, [animal, location, breed]);

  return (
    <div className="search-params">
      <form>
        <label htmlFor="location">
          Location
          <input
            id="location"
            value={location}
            placeholder="Location"
            onChange={(e) => setLocation(e.target.value)}
          />
        </label>
        <label htmlFor="animal">
          Animal
          <select
            id="animal"
            placeholder="Select an Animal you want to adopt"
            value={animal}
            onChange={(e) => {
              setAnimal(e.target.value);
              setBreed("");
            }}
          >
            <option />
            {ANIMALS.map((animal) => (
              <option key={animal}>{animal}</option>
            ))}
          </select>
        </label>
        <label htmlFor="breed">
          Breed
          <select
            id="breed"
            placeholder="Select the breed"
            disabled={breeds.length === 0}
            value={breed}
            onChange={(e) => setBreed(e.target.value)}
          >
            <option value="All" />
            {breeds.map((breed) => (
              <option key={breed}>{breed}</option>
            ))}
          </select>
        </label>
        <button>Submit</button>
      </form>
      {pets.map((pet) => (
        <Pet
          name={pet.animal}
          type={pet.breed}
          location={pet.location}
          key={pet.id}
        />
      ))}
    </div>
  );
};

export default SearchParams;
