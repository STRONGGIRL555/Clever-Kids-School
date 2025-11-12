import "./Comment.css";
import StarIcon from "@mui/icons-material/Star";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import YouTubeIcon from "@mui/icons-material/YouTube";
import FacebookIcon from "@mui/icons-material/Facebook";
import TwitterIcon from "@mui/icons-material/Twitter";
function Comment({ person, active }) {
  return (
    <div className="Comment">
      <div className="txt">
        <p>{person.p}</p>
        <h3>{person.name}</h3>
        <div className="star">
          <StarIcon className="star-icon"></StarIcon>
          <StarIcon className="star-icon"></StarIcon>
          <StarIcon className="star-icon"></StarIcon>
          <StarIcon className="star-icon"></StarIcon>
          <StarIcon className="star-icon"></StarIcon>
        </div>
        <div className="social">
          <WhatsAppIcon className="social-icon"></WhatsAppIcon>
          <YouTubeIcon className="social-icon"></YouTubeIcon>
          <FacebookIcon className="social-icon"></FacebookIcon>
          <TwitterIcon className="social-icon"></TwitterIcon>
        </div>
      </div>
      <img src={person.url} className="img" alt={person.name} />
    </div>
  );
}

export default Comment;
