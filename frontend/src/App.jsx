import { useState, useEffect } from "react";
import axios from "axios";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useNavigate,
} from "react-router-dom";
import Cookies from "js-cookie";

// Import components
import ProtectedRoute from "./components/protectedRoutes.jsx";
import Login from "./components/login/Loginbody.jsx";
import SetProfile from "./components/setprofile/SetProfile.jsx";
import Home from "./components/home/HomeMain.jsx";
import MainLayout from "./components/MainLayout.jsx";
import MyCart from "./components/mycart/MyCart.jsx";
import MyOrders from "./components/myorders/MyOrders.jsx";
import EditProfile from "./components/Editprofile/Editprofile.jsx";
import Search from "./components/search/Search.jsx";
import Logout from "./components/logout.jsx"
import ItemsPage from "./components/itemspage/itemspage.jsx";
import Seller from "./components/seller/seller.jsx";
const backendUrl = "http://localhost:5003";

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();
  const [user, setUser] = useState({});

  useEffect(() => {
    const verifyToken = async () => {
      const token = Cookies.get("token");
      if (!token) {
        setIsAuthenticated(false);
        setIsLoading(false);
        navigate("/login");
        return;
      }

      // console.log(token);

      try {
        console.log("Verifying token...");
        const response = await axios.post(`${backendUrl}/api/verifytoken`, {
          token, // Send token in the request body
        });
        console.log("Verification response:", response.data);

        // console.log(response.data.user);
        const user = response.data.user;
        setUser(user);
        // console.log(user);
        if (response.data.isValid) {
          setIsAuthenticated(true);
          const currentPath = window.location.pathname;
          console.log(currentPath);

          if (user.setProfile === false) {
            navigate("/setprofile");
          }

          if (currentPath === "/login" || currentPath === "/") {
            navigate("/editprofile");
          }
        } else {
          Cookies.remove("token");
          setIsAuthenticated(false);
          navigate("/login");
        }
      } catch (error) {
        Cookies.remove("token");
        setIsAuthenticated(false);
        navigate("/login");
      } finally {
        setIsLoading(false);
      }
    };

    verifyToken();
  }, [navigate]);

  if (isLoading) {
    return <div>Loading...</div>;
  }

  return (
    <>
      <div style={{ backgroundColor: "white", width: "100%", height: "100vh" }}>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route
            path="/setprofile"
            element={
              <ProtectedRoute isAuthenticated={isAuthenticated}>
                <SetProfile />
              </ProtectedRoute>
            }
          />
          <Route
            path="/home"
            element={
              <ProtectedRoute isAuthenticated={isAuthenticated}>
                <MainLayout user={user}>
                  <Home user={user} />
                </MainLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/mycart"
            element={
              <ProtectedRoute isAuthenticated={isAuthenticated}>
                <MainLayout user={user}>
                  <MyCart user={user} />
                </MainLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/myorders"
            element={
              <ProtectedRoute isAuthenticated={isAuthenticated}>
                <MainLayout user={user}>
                  <MyOrders user={user} />
                </MainLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/editprofile"
            element={
              <ProtectedRoute isAuthenticated={isAuthenticated}>
                <MainLayout user={user}>
                  <EditProfile user={user} />
                </MainLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/search"
            element={
              <ProtectedRoute isAuthenticated={isAuthenticated}>
                <MainLayout user={user}>
                  <Search user={user} />
                </MainLayout>
              </ProtectedRoute>
            }
          />

<Route
            path="/itemsPage"
            element={
              <ProtectedRoute isAuthenticated={isAuthenticated}>
                <MainLayout user={user}>
                  <ItemsPage user={user} />
                </MainLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/seller"
            element={
              <ProtectedRoute isAuthenticated={isAuthenticated}>
                <MainLayout user={user}>
                  <Seller user={user} />
                </MainLayout>
              </ProtectedRoute>
            }
          />

          <Route path="/logout" element={<Logout/>} />
          <Route path="*" element={<Login />} />
        </Routes>
      </div>
    </>
  );
}

export default App;
