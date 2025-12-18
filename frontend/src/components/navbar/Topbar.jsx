import styles from './NavMain.module.css';
import logo from '../../assets/logo.png';


function TopBar() {
  return (
    <>
      <nav className={`${styles.containerLogo} navbar`}>
        {/* <div className="container"> */}
          {/* <a href="#"><img src={logo} className={`${styles.logoNav}`}/></a> */}
          {/* <h1 className={`${styles.companyName}`}>BuyItIIIT</h1> */}
        {/* </div> */}
      </nav>
    </>
  );
}

export default TopBar;