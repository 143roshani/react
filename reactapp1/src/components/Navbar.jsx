import { FaFilm, FaGlobe, FaHome, FaPersonBooth, FaPhone, FaShoppingCart} from "react-icons/fa";
import { BiSearch } from "react-icons/bi";
import { FaPerson } from "react-icons/fa6";
import { Link } from "react-router-dom";
import { IoMdHome } from "react-icons/io";
import { TbArrowRoundaboutLeft } from "react-icons/tb";
import { FaPhoneAlt } from "react-icons/fa";
import { FaBloggerB } from "react-icons/fa";
import  NavItem from "../data/Navitem";
const Navbar = () => {
	function handleClick() {
		alert("Button clicked");
	}

	return (
		<div
			className="nav"
			style={{
				display: "flex",
				alignItems: "center",
				justifyContent: "space-between",
				padding: "1rem 2rem",
				backgroundColor: "#0e0d0dff", // Daraz orange
				color: "white",
			}}
		>
			{/* ✅ Logo */}
			<div className="logo" style={{ fontWeight: "bold", fontSize: "1.5rem" }}>
				<img src="daraz.png"

					style={{ height: "40px" }}
				/>
			</div>

			{/* ✅ Search Bar */}
			<div
				className="search-bar"
				style={{
					flex: 1,
					margin: "0 2rem",
					display: "flex",
					alignItems: "center",
					background: "white",
					borderRadius: "4px",
					padding: "0.5rem",
				}}
			>
				<input
					type="text"
					placeholder="Search in Daraz"
					style={{
						border: "none",
						outline: "none",
						width: "100%",
						fontSize: "1rem",
					}}
				/>
				<BiSearch style={{ color: "#141313ff", fontSize: "1.5rem" }} />
			</div>

			{/* ✅ Nav Icons */}

			<div className="nav-links" style={{ display: "flex", gap: "1rem", alignItems: "center" }}>



				<ul>
					{/* <li>
						<Link to="/">
							<FaHome />Home</Link>
					</li>
					<li>
						<Link to ="/About">
				
							<FaPerson />About</Link>



					</li>
					<li>
						<Link to="/Contact">
							<FaPhone />Contact</Link>

					</li>
					<li>
						<Link to="/Blog">
							<FaGlobe />Blog</Link>


					</li>
					<li>
                       <Link to="/Movies">
							<FaFilm/>Movies</Link>





						<button onMouseOver={handleClick} >clickme </button>
					</li> */}
					{NavItem.map((item,i)=>{
						return (
							<li key={item.id}>
								<Link to={item.to}> <item.icon />{item.title}</Link>
							</li>
						);
					})}

				</ul>

			</div>
		</div>
	);
};

export default Navbar;