import logo from "../../assets/logo.png";

// Import css modules stylesheet as styles
import styles from "./HomeMain.module.css";
import "bootstrap/dist/css/bootstrap.min.css";
import MainCarousal from "./Carousal";
import ItemCard from "./card";
// import images 


function Home() {
  return (
    <>
      <div className={`${styles.mainContainer}`}>
        <div className={`${styles.carouselContainer}`}>
          <MainCarousal />  
        </div>

        <div
        className={`${styles.exploreContainer}`}
        >
          <h1>Explore</h1>
          <p>This is the home page of the app.</p>
          <div className={`${styles.cardContainer}`}>
          <ItemCard />
          <ItemCard />
          <ItemCard />
          <ItemCard />
          </div>

        </div>
      </div>
    </>
  );
}

export default Home;
