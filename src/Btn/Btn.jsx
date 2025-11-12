import "./Btn.css";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import IconButton from "@mui/material/IconButton";
function Btn({ title, w, c, url }) {
  return (
    <a className="Btn" style={{ width: w, backgroundColor: c }} href={url}>
      <IconButton style={{ backgroundColor: "white" }}>
        <ArrowForwardIcon
          style={{ color: c }}
          className="arrow"
        ></ArrowForwardIcon>
      </IconButton>
      <span> {title}</span>
    </a>
  );
}

export default Btn;
