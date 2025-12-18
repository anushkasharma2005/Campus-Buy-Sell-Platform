import { useNavigate } from "react-router-dom";


function Logout(){
   const navigate = useNavigate();
   document.cookie = "token=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;"; // Clear the cookie
   navigate('/login')

}

export default Logout;