import { Hero } from "../../hero/Hero";

import desktop1280 from "../../../assets/images/home/hero/desktop/desktop_1280.webp";
import desktop1920 from "../../../assets/images/home/hero/desktop/desktop_1920.webp";
import desktop2560 from "../../../assets/images/home/hero/desktop/desktop_2560.webp";

import mobile800 from "../../../assets/images/home/hero/mobile/mobile_800.webp";
import mobile1200 from "../../../assets/images/home/hero/mobile/mobile_1200.webp";
import mobile1600 from "../../../assets/images/home/hero/mobile/mobile_1600.webp";
import { Link } from "react-router";

import styles from "./HomePage.module.css";

export function HomePage() {
  return (
    <>
      <Hero
        title={"Fakestore's Home"}
        caption={"Discover yourself."}
        alt={"A woman wearing a red dress in a grassy field"}
        desktop1280={desktop1280}
        desktop1920={desktop1920}
        desktop2560={desktop2560}
        mobile800={mobile800}
        mobile1200={mobile1200}
        mobile1600={mobile1600}
        overlay={<Navigation />}
      />
    </>
  )
}

function Navigation() {
  return (
    <nav className={styles.nav} aria-label="Explore">
      <p className={styles.navText}>Something for every occasion.</p>
      <ul className={styles.navList}>
        <li>
          <Link to="/shop">Explore our catalogue</Link>
        </li>
        <li>
          <Link to="/checkout">Check your cart</Link>
        </li>
      </ul>
    </nav>
  )
}