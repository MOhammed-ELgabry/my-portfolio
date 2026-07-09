// import HeroContent from "../components/hero/HeroContent";
// import HeroImage from "../components/hero/HeroImage";

// export default function Hero() {
//   return (
//     <section 
//     id="hero"
//     className="min-h-screen  flex items-center ">
//       <div className="max-w-7xl mx-auto w-full px-6 lg:px-8">
//         <div className="grid lg:grid-cols-2 gap-16 items-center">
//           <HeroContent />
//           <HeroImage />
//         </div>
//       </div>
//     </section>
//   );
// }

import HeroContent from "../components/hero/HeroContent";
import HeroImage from "../components/hero/HeroImage";

export default function Hero() {
  return (
    <section
      id="hero"
      className="
        min-h-screen
        flex
        items-center
        pt-28
        md:pt-20
        lg:pt-0
      "
    >
      <div className="max-w-7xl mx-auto w-full px-6 lg:px-8">
        <div   className="
    grid
    lg:grid-cols-2
    gap-12
    lg:gap-16
    items-center
  "
>
          <div className="order-2 lg:order-1">
  <HeroContent />
</div>
          <HeroImage />
        </div>
      </div>
    </section>
  );
}