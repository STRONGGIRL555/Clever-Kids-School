import "./Feature.css";

function Feature({ box }) {
  let Icon = box.icon;
  return (
    <div className="Feature" style={{ backgroundColor: box.clr }}>
      <Icon className="icon" style={{ color: box.clr }} />
      <h2>{box.h}</h2>
      <p>{box.body}</p>
    </div>
  );
}

export default Feature;
