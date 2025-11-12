import "./Photo.css";
import Twitter from "@mui/icons-material/Twitter";
import CameraAltIcon from "@mui/icons-material/CameraAlt";
// import { faCamera } from "@fortawesome/free-regular-svg-icons";
// import CardMedia from "@mui/material/CardMedia";
function Photo({ photo }) {
  return (
    <div className="Photo">
      <CameraAltIcon className="ico"></CameraAltIcon>
      <img src={photo.url} alt="" />
      <div className="des">
        <h3>{photo.h}</h3>
        <p>{photo.p}</p>
      </div>
    </div>
  );
}

export default Photo;
