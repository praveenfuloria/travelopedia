import { useState } from "react";
import {
  useAddDestinationMutation,
  useGetAllDestinationQuery,
} from "../api/DestinationApi";

function AddDestination() {
  const [newCity, setNewCity] = useState("");
  const [newCountry, setNewCountry] = useState("");
  const [addDestinationMutation, resultobj] = useAddDestinationMutation();
  const { data: destinations } = useGetAllDestinationQuery();

  const getNextid = () => {
    if (!destinations && destinations.length == 0) {
      return 1;
    } else {
      const maxId = Math.max(...destinations.map((dest) => dest.id));
      return maxId + 1;
    }
  };

  const handleAddDestinationData = (formdata) => {
    const city = formdata.get("city");
    const country = formdata.get("country");

    try {
      addDestinationMutation({
        id: getNextid,
        city: newCity,
        country: newCountry,
        daysNeeded: parseInt(Math.random() * 10 + 1),
      });
    } catch (error) {
      console.error(error);
    } finally {
      setNewCity("");
      setNewCountry("");
    }
  };

  return (
    <div className="py-4 border">
      <form action={handleAddDestinationData}>
        <div className="row col-10 offset-1">
          <h4>Enter a new Destination</h4>
          <div className="col-5 p-1">
            <input
              value={newCity}
              name="city"
              onChange={(e) => setNewCity(e.target.value)}
              className="form-control"
              placeholder="Enter City..."
            />
            <input
              value={newCountry}
              name="country"
              onChange={(e) => setNewCountry(e.target.value)}
              className="form-control"
              placeholder="Enter Country..."
            />
            <div className="col-5 p-1">
              <button className="btn btn-success form-control">Add</button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}

export default AddDestination;
