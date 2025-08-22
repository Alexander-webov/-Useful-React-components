import GetYourGeoPosition from "./components/GetYourGeoPosition/GetYourGeoPosition";
import StartRating from "./components/StarRating/StarRating";

function App() {
  return (
    <>
      <h1 style={{ textAlign: "center", fontSize: "36px" }}>
        Useful React components
      </h1>
      <h2>Demo component: StartRating</h2>
      <StartRating />

      <GetYourGeoPosition />
    </>
  );
}

export default App;
