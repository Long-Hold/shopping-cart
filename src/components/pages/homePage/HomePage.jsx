import { Hero } from "../../hero/Hero";

import desktop1280 from "../../../assets/images/home/hero/desktop/desktop_1280.webp";
import desktop1920 from "../../../assets/images/home/hero/desktop/desktop_1920.webp";
import desktop2560 from "../../../assets/images/home/hero/desktop/desktop_2560.webp";

import mobile800 from "../../../assets/images/home/hero/mobile/mobile_800.webp";
import mobile1200 from "../../../assets/images/home/hero/mobile/mobile_1200.webp";
import mobile1600 from "../../../assets/images/home/hero/mobile/mobile_1600.webp";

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
      />
    </>
  )
}