import Collection from "../../components/public/home/Collection";
import Hero from "../../components/public/home/Hero";
import PublicFooter from "../../components/public/home/PublicFooter";
import PublicNavbar from "../../components/public/home/PublicNavbar";
import Sales from "../../components/public/home/Sales";
import Trending from "../../components/public/home/Trending";

export default function Home() {

    return <div className="bg-white">
        <Hero />
        <Trending />
        <Collection />
        <Sales />
    </div>

}
