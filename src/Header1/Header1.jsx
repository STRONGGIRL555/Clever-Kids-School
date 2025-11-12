import "./Header1.css";

function Header1() {
  return (
    <div className="header1">
      <div className="name">
        <a href="#home">
          <img className="sm-img" src="logo.png" alt="" />
        </a>
        <a href="#home">
          <h1>clever kids school</h1>
        </a>
      </div>
      <div className="contact">
        <a href="#">
          <i className="fa-solid fa-right-to-bracket"></i> log in
        </a>
        <button>sign up</button>
      </div>
    </div>
  );
}

export default Header1;
