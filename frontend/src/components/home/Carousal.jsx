import Carousel from 'react-bootstrap/Carousel';
import cloths from "../../assets/cloths.jpg";
import general from "../../assets/general.jpg";
import styles from "./HomeMain.module.css";
import electronic from "../../assets/electronic.jpg";
import food from "../../assets/food.jpg";

function MainCarousal() {
   return (
     <Carousel >
       <Carousel.Item interval={1500} style={{ borderRadius: "20px" }}>
         <div className={`${styles.overlay}`}>
           <img src={cloths} alt="Cloths" className={`${styles.image}`} />
         </div>
         <Carousel.Caption>
           <h3 className={`${styles.Caption}`}>First slide label</h3>
           <p className={`${styles.Caption}`}>Nulla vitae elit libero, a pharetra augue mollis interdum.</p>
         </Carousel.Caption>
       </Carousel.Item>
       <Carousel.Item interval={1500} style={{ borderRadius: "20px" }}>
         <div className={`${styles.overlay}`}>
           <img src={general} alt="General" className={`${styles.image}`} />
         </div>
         <Carousel.Caption>
           <h3 className={`${styles.Caption}`}>Second slide label</h3>
           <p className={`${styles.Caption}`}>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
         </Carousel.Caption>
       </Carousel.Item>
       <Carousel.Item interval={1500}>
         <div className={`${styles.overlay}`}>
           <img src={food} alt="Food" className={`${styles.image}`} />
         </div>
         <Carousel.Caption>
           <h3 className={`${styles.Caption}`}>Third slide label</h3>
           <p className={`${styles.Caption}`}>Praesent commodo cursus magna, vel scelerisque nisl consectetur.</p>
         </Carousel.Caption>
       </Carousel.Item>
     </Carousel>
   );
 }
 
 export default MainCarousal;
 