import Btn from "../Btn/Btn";
import "./Welcome.css";
import "./Moving.css";
function Welcome() {
  return (
    <div className="Welcome">
      <div className="container">
        <div className="head">
          <h2>
            <span style={{ color: "#e5b233", fontSize: "40px" }}>20+</span>{" "}
            Years of Experience
          </h2>
          <p>
            Separated they live in. A small river named Duden flows by their
            place and supplies it with the necessary regelialia. It is a
            paradisematic country
          </p>
        </div>
        <div className="ImgRow1 ">
          <img className="one" src="/MovingTop/graduation-cap.png" alt="" />
          <img className="two" src="/MovingTop/graduation-cap.png" alt="" />
        </div>
        <div className="ImgRow2">
          <img className="three" src="/MovingTop/graduation-cap.png" alt="" />
          <img className="four" src="/MovingTop/graduation-cap.png" alt="" />
        </div>
        <Btn title="Read more" w="200px"></Btn>
      </div>
    </div>
  );
}

export default Welcome;
