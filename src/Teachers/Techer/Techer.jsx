import "./Techer.css";
import StarIcon from "@mui/icons-material/Star";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import YouTubeIcon from "@mui/icons-material/YouTube";
import FacebookIcon from "@mui/icons-material/Facebook";
import TwitterIcon from "@mui/icons-material/Twitter";
import InstagramIcon from "@mui/icons-material/Instagram";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
function Techer({ teacher }) {
  return (
    <div className="Techer">
      <img src={teacher.img} alt="" />
      <h3>{teacher.name}</h3>
      <p>{teacher.sub}</p>
      <div className="icons">
        <FacebookIcon className="icon"></FacebookIcon>
        <InstagramIcon className="icon"></InstagramIcon>
        <LinkedInIcon className="icon"></LinkedInIcon>
      </div>
    </div>
  );
}

export default Techer;
