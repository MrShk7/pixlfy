import Header from '../components/home/Header'
import Banner from '../components/home/Banner'
import ServiceSection from '../components/home/ServiceSection'
import WhyChooseSection from '../components/home/WhyChooseSection'
import HowItWorksSection from '../components/home/HowItWorksSection'
import FAQSection from '../components/home/FAQSection'
import PhotographySection from '../components/home/PhotographySection'
import Footer from '../components/home/Footer'
import '../assets/css/bootstrap.min.css'
import '../assets/css/home.css'

function Home() {
    return (
        <div className="page home-page">
            <Header />
            <main>
                <Banner />
                <ServiceSection />
                <WhyChooseSection />
                <HowItWorksSection />
                <FAQSection />
                <PhotographySection />
            </main>
            <Footer />
        </div>
    )
}

export default Home
