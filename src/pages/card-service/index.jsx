import React from 'react';
import { Sidebar } from '../../components/sidebar';
import './card-style.css';
import { Layout } from '../../components/layout';
import { Table } from 'react-bootstrap';

export const CardServices = () => {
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
                    <div class="title-box filter-title">
                        <h1>
                            <img src="/src/assets/images/left-arrow.svg" alt="" />
                            Service
                        </h1>
                        <div className="filter-input-box">
                            <form action="">
                                <div class="input-main-box">
                                    <div className="input-box">
                                        <input type="text" placeholder="Search" />
                                        <img src="/src/assets/images/search.svg" alt="" />
                                    </div>
                                    <div className="filter-btn-box">
                                        <button className="filter-btn">
                                            <img src="/src/assets/images/filter-icon.svg" alt="" />
                                        </button>
                                        <button className="service-btn">
                                            <img src="/src/assets/images/serplus-icon.svg" alt="" />
                                            Service
                                        </button>
                                    </div>
                                </div>
                            </form>
                        </div>
                    </div>
                    <div class="content service-content-main">
                        <div class="service-card-box">
                            <div class="service-img">
                                <img src="/src/assets/images/service-img.png" alt="" />
                            </div>
                            <div class="service-text">
                                <div class="service-top">
                                    <h4>
                                        Styling vintage car
                                    </h4>
                                    <div class="review">
                                        <img src="/src/assets/images/star.svg" alt="" />
                                        <span>4.5</span>
                                    </div>
                                </div>
                                <div class="service-address">
                                    <img src="/src/assets/images/Map-Point-Wave.svg" alt="" />
                                    <p>
                                        Rome, Italy
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div class="service-card-box">
                            <div class="service-img">
                                <img src="/src/assets/images/service-img.png" alt="" />
                            </div>
                            <div class="service-text">
                                <div class="service-top">
                                    <h4>
                                        Styling vintage car
                                    </h4>
                                    <div class="review">
                                        <img src="/src/assets/images/star.svg" alt="" />
                                        <span>4.5</span>
                                    </div>
                                </div>
                                <div class="service-address">
                                    <img src="/src/assets/images/Map-Point-Wave.svg" alt="" />
                                    <p>
                                        Rome, Italy
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div class="service-card-box">
                            <div class="service-img">
                                <img src="/src/assets/images/service-img.png" alt="" />
                            </div>
                            <div class="service-text">
                                <div class="service-top">
                                    <h4>
                                        Styling vintage car
                                    </h4>
                                    <div class="review">
                                        <img src="/src/assets/images/star.svg" alt="" />
                                        <span>4.5</span>
                                    </div>
                                </div>
                                <div class="service-address">
                                    <img src="/src/assets/images/Map-Point-Wave.svg" alt="" />
                                    <p>
                                        Rome, Italy
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div class="service-card-box">
                            <div class="service-img">
                                <img src="/src/assets/images/service-img.png" alt="" />
                            </div>
                            <div class="service-text">
                                <div class="service-top">
                                    <h4>
                                        Styling vintage car
                                    </h4>
                                    <div class="review">
                                        <img src="/src/assets/images/star.svg" alt="" />
                                        <span>4.5</span>
                                    </div>
                                </div>
                                <div class="service-address">
                                    <img src="/src/assets/images/Map-Point-Wave.svg" alt="" />
                                    <p>
                                        Rome, Italy
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div class="service-card-box">
                            <div class="service-img">
                                <img src="/src/assets/images/service-img.png" alt="" />
                            </div>
                            <div class="service-text">
                                <div class="service-top">
                                    <h4>
                                        Styling vintage car
                                    </h4>
                                    <div class="review">
                                        <img src="/src/assets/images/star.svg" alt="" />
                                        <span>4.5</span>
                                    </div>
                                </div>
                                <div class="service-address">
                                    <img src="/src/assets/images/Map-Point-Wave.svg" alt="" />
                                    <p>
                                        Rome, Italy
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div class="service-card-box">
                            <div class="service-img">
                                <img src="/src/assets/images/service-img.png" alt="" />
                            </div>
                            <div class="service-text">
                                <div class="service-top">
                                    <h4>
                                        Styling vintage car
                                    </h4>
                                    <div class="review">
                                        <img src="/src/assets/images/star.svg" alt="" />
                                        <span>4.5</span>
                                    </div>
                                </div>
                                <div class="service-address">
                                    <img src="/src/assets/images/Map-Point-Wave.svg" alt="" />
                                    <p>
                                        Rome, Italy
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="form-buttons">
                        <button className="btn btn-primary me-2 save">Save</button>
                        <button className="btn btn-secondary cancel">Cancel</button>
                    </div>
                </section>
            </main>
        </Layout>
    );
};