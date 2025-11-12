import "./StepBox.css";
function StepBox({ box }) {
  const Icon = box.icon;
  return (
    <div className="StepBox">
      <div className="top">
        <Icon className="icon" />
        <h2>{box.h}</h2>
      </div>
      <p>{box.body}</p>
    </div>
  );
}

export default StepBox;
