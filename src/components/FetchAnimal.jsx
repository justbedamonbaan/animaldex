import { useState} from "react";
import '../App.css'

function FetchAnimal() {
const [animal, setAnimal] = useState(null);
const [searchTerm, setSearchTerm] = useState(null)

  const fetchAnimalApi = async () => {
    const response = await fetch(`https://api.api-ninjas.com/v1/animals?name=${searchTerm}`, {
      headers: {
        "X-Api-Key": "0KM7tLGWJoRDn0TKiHkFwA==MmoToNlEYmkp5Lrg",
      },
    });

    const data = await response.json();
    console.log(data);
    setAnimal(data[0]);

  }
  return(
    <div className="container">
        <div>
            
           {animal && (
            <>
            <h1>Animal: {animal.name} Scientific name: {animal.taxonomy?.scientific_name || "???"}</h1>
            <p><strong>Description</strong>: {animal.characteristics?.slogan || "" + " " + animal.characteristics?.most_distinctive_feature || "???"}</p>
            <p><strong>Specifications</strong><br/>height: {animal.characteristics?.height || animal.characteristics?.length || "???"}<br/>
            weight: {animal.characteristics?.weight || "???"}<br/>
            Life span: {animal.characteristics?.lifespan || "???"}</p>
            <p><strong>Locations</strong><br/>Common encouter:{animal.locations[0] || "???"}, {animal.locations[1] || "???"}<br/>
             On routes: {animal.characteristics?.habitat || "???"}</p>
            <p><strong>Ecology</strong><br/> predators: {animal.characteristics?.predators}<br />
               prey: {animal.characteristics?.main_prey}
            </p>
           </>
           )}
            <input type="text" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} placeholder="Search animal" onKeyDown={(e) => {if(e.key === 'Enter'){fetchAnimalApi()}}}/>
            <button onClick={fetchAnimalApi}>press me for animal knowledge</button>
        </div>
    </div>
  )
}

export default FetchAnimal