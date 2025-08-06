import { FaPerson } from "react-icons/fa6";
import { FaHome } from "react-icons/fa";
import { IoMdContact } from "react-icons/io";
import { IoCamera } from "react-icons/io5";
import { MdOutlineLocalMovies } from "react-icons/md";



const NavItem = [

  {
    id: 1,
    title: "Home",
    to:"/",
    icon: FaHome, 
  },
   {
    id: 2,
    title: "About",
    to:"/about",
    icon:FaPerson,
  },
   {
    id: 3,
    title: "Contact",
    to:"/contact", 
    icon:  IoMdContact, 
  },
   {
    id: 4,
    title: "Blog",
    to:"blog",
    icon:IoCamera ,
  },
   {
    id: 5,
    title: "Movies",
    to: "/movies",
    icon:MdOutlineLocalMovies,
  },

   {
    id: 6,
    title: "Register",
    to: "/register",
       icon:MdOutlineLocalMovies,
   },
  
]

export default NavItem;