import cloths from "../../assets/cloths.jpg";
import Card from 'react-bootstrap/Card';
import styles from "./card.module.css";



function ItemCard() {
  return (
    <Card className={` ${styles.card} text-white`}>
      <Card.Img src={cloths} style={{height:"100%"}} alt="Card image" />
      <Card.ImgOverlay className={`${styles.overlay}`}>
         <Card.Title>Card title</Card.Title>
        {/*<Card.Text>
          This is a wider card with supporting text below as a natural lead-in
          to additional content. This content is a little bit longer.
        </Card.Text>
        <Card.Text>Last updated 3 mins ago</Card.Text> */}
      </Card.ImgOverlay>

    </Card>
  );
}

export default ItemCard;