import "./video.css";
import Btn from "../Btn/Btn";
function Video() {
  return (
    <div className="video">
      <video autoPlay muted loop controls>
        <source src="video.mp4" type="video/mp4" />
      </video>
      <Btn title="explore more" w="200px"></Btn>
    </div>
  );
}

export default Video;
