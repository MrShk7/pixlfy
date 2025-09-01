import { Layout } from "../../components/layout"
import './style.css';
import Union from '../../assets/images/Union.svg'
import Customer from '../../assets/images/customer-icon.svg'
import Service from '../../assets/images/service-camera-icon.svg'
import Portfolio from '../../assets/images/Portfolio-gallery-icon.svg'

export const Dashboard = () => {
    return (
        <Layout>
            <main className="main-wrapper">
                <section className="main-content">
                    <div className="mobile-menu">
                        <div className="fa-bar">
                            <button>
                                <span></span>
                            </button>
                        </div>
                        <div className="aside-logo mobile-logo">
                            <a href="#">
                                <img src="/src/assets/images/main-Logo.svg" alt="Main Logo" />
                            </a>
                        </div>
                        <div className="mobile-user">
                            <div className="user-img">
                                <img src="/src/assets/images/user-img.png" alt="User Profile" />
                            </div>
                        </div>
                    </div>
                    <div className="title-box">
                        <h1>
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M19 12H5M12 19L5 12L12 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                            Dashboard
                        </h1>
                    </div>
                    <div className="main-content">
                        <div className="dashboard-contant-left">
                            <div className="dashboard-top-box">
                                <div className="dashboard-left-content">
                                    <div className="top-card-box">
                                        <h3>
                                            22%
                                            <br />
                                            Website Completion
                                        </h3>
                                        <p>
                                            Your website is waiting — complete the customization and go live!"
                                        </p>
                                    </div>
                                    <div className="btn-box">
                                        <a href="#">
                                            Continue
                                        </a>
                                    </div>
                                </div>
                                <div className="overview-main-box">
                                    <div className="overview-title">
                                        <h3>Overview</h3>
                                    </div>
                                    <div className="overview-icon-box">
                                        <div className="overview-icon">
                                            <img src={Union} alt="" />
                                            <div className="overview-content">
                                                <h6>22</h6>
                                                <span>Booking</span>
                                            </div>
                                        </div>
                                        <div className="overview-icon">
                                            <img src={Customer} alt="" />
                                            <div className="overview-content">
                                                <h6>40</h6>
                                                <span>Customer</span>
                                            </div>
                                        </div>
                                        <div className="overview-icon">
                                            <img src={Service} alt="" />
                                            <div className="overview-content">
                                                <h6>44</h6>
                                                <span>Service</span>
                                            </div>
                                        </div>
                                        <div className="overview-icon">
                                            <img src={Portfolio} alt="" />
                                            <div className="overview-content">
                                                <h6>20</h6>
                                                <span>Portfolio</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="overview-main-box">
                                    <div className="overview-title">
                                        <h3>Service wise Booking</h3>
                                    </div>
                                    <div className="chart-container">
                                        <canvas id="myChart"></canvas>
                                        <div className="chart-center">
                                            <h2>2540</h2>
                                            <p>Booking</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
        </Layout>
    )
}