import "./Opinon.css";
import StarIcon from "@mui/icons-material/Star";
export default function Opinion({ rev }) {
  return (
    <div className="rev">
      <img src={rev.img} alt={rev.name} className="rev-img" />
      <h3 className="rev-name">{rev.name}</h3>
      <div className="stars">
        <StarIcon style={{ color: "var(--ylellow-dense)" }}></StarIcon>
        <StarIcon style={{ color: "var(--ylellow-dense)" }}></StarIcon>{" "}
        <StarIcon style={{ color: "var(--ylellow-dense)" }}></StarIcon>
        <StarIcon style={{ color: "var(--ylellow-dense)" }}></StarIcon>
        <StarIcon style={{ color: "var(--ylellow-dense)" }}></StarIcon>
      </div>
      <p className="rev-role">{rev.role}</p>
      <p className="rev-des">{rev.des}</p>
    </div>
  );
}
