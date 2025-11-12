import "./Txt.css";

function Txt({ p, h }) {
  return (
    <div className="Txt">
      <h2>{h}</h2>
      <p>{p}</p>
    </div>
  );
}

export default Txt;
