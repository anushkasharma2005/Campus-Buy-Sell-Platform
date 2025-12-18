import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import Cookies from "js-cookie";
// Import css modules stylesheet as styles
import "bootstrap/dist/css/bootstrap.min.css";
import styles from "./Editprofile.module.css";

const backendUrl = "http://localhost:5003";

const EditProfile = ({ user }) => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    firstName: user.firstName || "",
    lastName: user.lastName || "",
    email: user.email || "",
    age: user.age || "",
    phoneNo: user.phoneNo || "",
    pronouns: user.pronouns || "",
  });

  const handleChange = (event) => {
    const { id, value } = event.target;
    setFormData((prevData) => ({
      ...prevData,
      [id]: value, // Dynamically set the value based on the id
    }));
  };

  async function handleEditProfile(event) {
    // Function to handle the setting up of profile
    event.preventDefault();

    console.log(event.target.firstName);
    let firstName = event.target.firstName.value;
    let lastName = event.target.lastName.value;
    let age = event.target.age.value;
    let phoneNo = event.target.phoneNo.value;
    let pronouns = event.target.pronouns.value;

    console.log(firstName, lastName, age, phoneNo, pronouns);
    if (firstName === "") {
      firstName = user.firstName;
    }
    if (lastName === "") {
      lastName = user.lastName;
    }
    if (age === "") {
      age = user.age;
    }
    if (phoneNo === "") {
      phoneNo = user.phoneNo;
    }
    if (pronouns === "") {
      pronouns = user.pronouns;
    }

    console.log(firstName, lastName, age, phoneNo, pronouns);

    try {
      const token = Cookies.get("token");
      console.log(token);
      axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;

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
      if (message == "Profile Set Successfully") {
        // If the profile is set successfully then navigate to the home page
        alert("Profile Set Successfully");
      } else {
        // If the profile is not set successfully then show an alert message and reload the page
        alert(message);
        window.location.reload();
      }
    } catch (error) {
      console.error("Profile Set failed:", error.response?.data || error);
    }
  }

  console.log(user);

  return (
    <>
      <div className={`${styles.mainContainer}`}>
        <h1>My Profile</h1>

        <div className={`${styles.formContainer}`}>

          <form onSubmit={handleEditProfile}>
            <div className={`${styles.inputDiv} form-group`}>
              <input
                type="text"
                className={`${styles.inputText} form-control`}
                id="firstName"
                placeholder="First Name"
                value={formData.firstName}
                onChange={handleChange}
              />
            </div>
            <div className={`${styles.inputDiv} form-group`}>
              <input
                type="text"
                className={`${styles.inputText} form-control`}
                id="lastName"
                placeholder="Last Name"
                value={formData.lastName}
                onChange={handleChange}
              />
            </div>
            <div className={`${styles.inputDiv} form-group`}>
              <input
                type="email"
                disabled
                className={`${styles.inputText} form-control`}
                id="email"
                placeholder="IIIT Email"
                value={formData.email}
              />
            </div>
            <div className={`${styles.inputDiv} form-group`}>
              <input
                type="text"
                className={`${styles.inputText} form-control`}
                id="age"
                placeholder="Age"
                value={formData.age}
                onChange={handleChange}
              />
            </div>

            <div className={`${styles.inputDiv} form-group`}>
              <input
                type="text"
                className={`${styles.inputText} form-control`}
                id="phoneNo"
                placeholder="Phone Number"
                value={formData.phoneNo}
                onChange={handleChange}
              />
            </div>

            <select
              className={`${styles.formSelectCustom} form-select`}
              id="pronouns"
              value={formData.pronouns}
              onChange={handleChange}
            >
              <option disabled>Gender</option>
              <option value="He/Him">He/Him</option>
              <option value="She/Her">She/Her</option>
              <option value="They/Them">They/Them</option>
              <option value="Dont Specify">Don't specify</option>
            </select>

            <button type="submit" className={`${styles.submitBtn} btn btn-primary`}>
              Save Changes
            </button>
          </form>
        </div>
      </div>
    </>
  );
};

export default EditProfile;
