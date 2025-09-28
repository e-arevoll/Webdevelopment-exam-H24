import HomepageMessage from "../components/HomepageMessage";
import ThoughtList from "../components/ThoughtList";
import Footer from "../components/shared/Footer";

const HomePage = () => {
    return (
        <section>
            <HomepageMessage/>
            <ThoughtList/>
            <Footer/>
        </section>
    )
}

export default HomePage;