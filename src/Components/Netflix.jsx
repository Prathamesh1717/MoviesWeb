import seriesData from "../api/seriesData";
import NetflixSeries from "./NetflixSeries";

const Netflix = () => {
  return (
    <ul className="grid grid-two-cols grid-three-cols">
      {seriesData.map((curElem) =>{
        return (
          <NetflixSeries key={curElem.id} curElem={curElem} />
        )
      })}
    </ul>
  );
};

export default Netflix;
