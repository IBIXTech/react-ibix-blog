import "./header.css";

const Header = () => (
  <div className="header-container">
    <img
      src="https://res.cloudinary.com/dyvxdlyrr/image/upload/v1767860003/Article-Header_Ecommerce_Website_ntzksx.webp"
      alt="banner"
      className="banner-img"
    />

    <ul className="nav-options">
      <li>Home</li>
      <li>Products</li>
      <li>Contact</li>
    </ul>
  </div>
);
export default Header;
