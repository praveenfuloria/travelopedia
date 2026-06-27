import {
  useGetAllDestinationQuery,
  useDeleteDestinationMutation,
} from "../api/DestinationApi";
import Destination from "./Destinations";

function DestinationList() {
  const { isError, isLoading, isSuccess, error, data } =
    useGetAllDestinationQuery();
  let content;
  if (isLoading) {
    content = <p>Loading...</p>;
  } else if (isSuccess) {
    content = data.map((destination) => {
      return <Destination destination={destination} key={destination.id} />;
    });
  } else if (isError) {
    content = <p>{error}</p>;
  }
  return <div>{content}</div>;
}

export default DestinationList;
