import React from 'react';
import { Link } from 'react-router-dom';
import styles from './NavMain.module.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import { NavLink } from 'react-router-dom';
import avatar from '../../assets/avatar.png';
import Home from '../../assets/home.png';
import Explore from '../../assets/explore.png';
import Search from '../../assets/search.png';
import MyOrders from '../../assets/orders.png';
import MyCart from '../../assets/cart.png';
import Profile from '../../assets/profile.png';
import Logout from '../../assets/logout.png';
import Seller from '../../assets/seller.png';

const navItems=['Home','Search', 'My Orders', 'My Cart','Deliver', 'Profile', 'Logout']
const navLinks=['home','search', 'myorders', 'mycart','seller', 'editprofile', 'logout']
const iconList=[Home, Search, MyOrders, MyCart,Seller, Profile, Logout]
const NavMain = ({user}) => {
   return (
      <>
      <div className={`${styles.sideNavbarContainer}`}>

         <div className={`${styles.nameDisplayContainer}`}>
            <img src={avatar} alt="PFP" className={`${styles.pfp}`}/>
            <h3>{user.firstName} {user.lastName} </h3>
         </div>
         {navItems.map((item, index) => {
               return (
                  <NavLink to={`/${navLinks[index]}`} key={index} className={`${styles.navButton}`}>
                     <div className={`${styles.iconsDiv}`}> <img src={iconList[index]} className={`${styles.icons}`}/></div>
                     <button className={`${styles.btn}`}>{item}</button>
                  </NavLink>
               );
         })}
      </div>
      </>
   );
};

export default NavMain;