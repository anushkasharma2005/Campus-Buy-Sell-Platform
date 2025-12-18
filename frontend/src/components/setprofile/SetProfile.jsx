import { useEffect } from "react";
import axios from "axios";

// Import css modules stylesheet as styles
import 'bootstrap/dist/css/bootstrap.min.css';
import styles from "./SetProfile.module.css"; 
import { useNavigate } from "react-router-dom";

const backendUrl = "http://localhost:5003";


function SetProfile() {
   const navigate = useNavigate();

   
  async function handleSetProfile(event) { // Function to handle the setting up of profile
    event.preventDefault();

    const firstName = event.target.firstName.value;
    const lastName = event.target.lastName.value;
    const age = event.target.age.value;
    const phoneNo = event.target.phoneNo.value;
    const pronouns = event.target.pronouns.value;

    console.log(firstName, lastName, age, phoneNo, pronouns);

    try {
      const response = await axios.post(
        `${backendUrl}/api/setprofile`, // connect to node server and request to set up profile
        {
          firstName,
          lastName,
          age,
          phoneNo,
          pronouns,
        }
      );
      const message = response.data.message;
      if (message == "Profile Set Successfully") { // If the profile is set successfully then navigate to the home page
      //   window.location.href = "/home";
        navigate("/home");
      } else { // If the profile is not set successfully then show an alert message and reload the page
        alert(message);
        window.location.reload();
      }
    } catch (error) {
      console.error("Profile Set failed:", error.response?.data || error);
    }
  }

return (
   <>
      <div className={`${styles.container_main}`}>
         <div className={`${styles.container}`}>
            <h1>Set Up Profile!</h1>
            <div className={`${styles.formContainer}`}>
               <form onSubmit={handleSetProfile}>
                  <input
                     type="text"
                     className={` ${styles.input_custom} form-control`}
                     style={{ width: "48%", minWidth: "300px" }}
                     placeholder="First Name"
                     name="firstName"
                     required
                  />
                  <input
                     type="text"
                     className={` ${styles.input_custom} form-control`}
                     style={{ width: "47%", minWidth: "300px" }}
                     placeholder="Last Name"
                     name="lastName"
                     required
                  />
                  <input
                     type="text"
                     name="age"
                     className={` ${styles.input_custom} form-control`}
                     placeholder="Age"
                     required
                  />
                  <input
                     type="int"
                     name="phoneNo"
                     className={` ${styles.input_custom} form-control`}
                     placeholder="Contact Number"
                     required
                  />
                  <select
                     className={`${styles.select_custom}  form-select`}
                     name="pronouns"
                     defaultValue="Gender"
                     required>
                     <option disabled>Gender</option>
                     <option value="He/Him">He/Him</option>
                     <option value="She/Her">She/Her</option>
                     <option value="They/Them">They/Them</option>
                     <option value="Dont Specify">Don't specify</option>
                  </select>
                  <br />
                  <br />
                  <button type="submit" className={`${styles.btn}`}>Submit</button>
                  
               </form>
            </div>
         </div>
      </div>
   </>
);
}

export default SetProfile;
