import React from 'react';
import { Sidebar } from '../../components/sidebar';
import './style.css';
import { Layout } from '../../components/layout';

export const CreatServices = () => {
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
                            Services
                        </h1>
                    </div>
                    <div className="content">
                        <div className="service-content">
                            <div className="service-form">
                                <div className="input-box">
                                    <label>Service name</label>
                                    <input type="text" placeholder="Enter service name" />
                                </div>
                                <div className="row-tow">
                                    <div className="input-box">
                                        <label>Category</label>
                                        <select>
                                            <option>Select</option>
                                            <option>Photography</option>
                                            <option>Video</option>
                                        </select>
                                    </div>
                                    <div className="input-box">
                                        <label>Price</label>
                                        <input type="text" placeholder="$0.00" />
                                    </div>
                                </div>
                                <div className="row-tow">
                                    <div className="input-box">

                                        <label>Start Date</label>
                                        <input type="date" />
                                    </div>

                                    <div className="input-box">
                                        <label>Deadline</label>
                                        <input type="date" />
                                    </div>
                                </div>
                                <div className="input-box">

                                    <label>Location</label>
                                    <input type="text" placeholder="Set your location" />

                                </div>

                                <div className="input-box">

                                    <label>Website Link</label>
                                    <input type="url" placeholder="https://" />
                                </div>

                                <div className="input-box">

                                    <label>Description</label>
                                    <textarea placeholder="Describe your service"></textarea>
                                </div>
                            </div>
                            <div className="photos">
                                <div className="photo-title">
                                    <h4>
                                        Photos
                                    </h4>
                                </div>
                                <div className="upload-box">
                                    <div className="upload-img">
                                        <img src="assets/images/gallery.svg" alt="" />
                                    </div>
                                    <div className="upload-content">
                                        <h5>
                                            Upload Photo
                                        </h5>
                                        <p>
                                            Size : 2 MB & Type : JPG, PNG & JPEG
                                        </p>
                                    </div>
                                </div>
                                <div className="photo-grid">
                                    <img src="/src/assets/images/Photos1.png" alt="" />
                                    <img src="/src/assets/images/Photos1.png" alt="" />
                                    <img src="/src/assets/images/Photos1.png" alt="" />
                                    <img src="/src/assets/images/Photos1.png" alt="" />
                                    <img src="/src/assets/images/Photos1.png" alt="" />
                                    <img src="/src/assets/images/Photos1.png" alt="" />
                                    <img src="/src/assets/images/Photos1.png" alt="" />
                                    <img src="/src/assets/images/Photos1.png" alt="" />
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