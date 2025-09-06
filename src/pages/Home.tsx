import Intro from "../components/home/Intro";
import Footer from "../components/layout/Footer";
import Portfolio from "../components/home/Portfolio";

const Home = () => {
  return (
    <div className="pl-8  md:pl-28  pt-6 xl:pl-32 xl:pt-6 2xl:pl-36 2xl:pt-8 bg-white ">
      <Intro />
      <Portfolio />
      <Footer />
    </div>
  );
};

export default Home;
