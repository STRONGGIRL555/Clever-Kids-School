import "./Moving.css";

export default function Moving() {
  return (
    <div
      id="x"
      className="carousel slide MainMoving carousel-fade"
      data-ride="carousel"
      data-interval="3000"
      data-pause="hover"
      // data-effect="zoom"

      data-wrap="true"
    >
      {/* inner */}
      <div className="carousel-inner">
        <div
          className="carousel-item MainMove active"
          style={{ backgroundImage: "url('Bg/1.jpg')" }}
        ></div>
        <div
          className="carousel-item MainMove"
          style={{ backgroundImage: "url('Bg/2.jpg')" }}
        ></div>
        <div
          className="carousel-item MainMove"
          style={{ backgroundImage: "url('Bg/3.jpg')" }}
        ></div>
      </div>
    </div>
  );
}
