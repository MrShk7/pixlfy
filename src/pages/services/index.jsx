import React from 'react';
import { Sidebar } from '../../components/sidebar';
import './style.css';
import { Layout } from '../../components/layout';
import { Table } from 'react-bootstrap';

export const Services = () => {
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
                                            <img src="/src/assets/images/plus-icon.svg" alt="" />
                                            Service
                                        </button>
                                    </div>
                                </div>
                            </form>
                        </div>
                    </div>
                    <div className="content">
                        <Table striped bordered hover responsive>
                            <thead>
                                <tr>
                                    <th>#</th>
                                    <th>Service Name</th>
                                    <th>Category</th>
                                    <th>Duration</th>
                                    <th>Price</th>
                                    <th>Status</th>
                                    <th>Created Date</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>1</td>
                                    <td>Portrait Photography</td>
                                    <td>Photography</td>
                                    <td>2 hours</td>
                                    <td>$150</td>
                                    <td><span className="badge bg-success">Active</span></td>
                                    <td>2024-01-15</td>
                                    <td>
                                        <button className="btn btn-sm btn-outline-primary me-2">Edit</button>
                                        <button className="btn btn-sm btn-outline-danger">Delete</button>
                                    </td>
                                </tr>
                                <tr>
                                    <td>2</td>
                                    <td>Wedding Photography</td>
                                    <td>Photography</td>
                                    <td>8 hours</td>
                                    <td>$800</td>
                                    <td><span className="badge bg-success">Active</span></td>
                                    <td>2024-01-10</td>
                                    <td>
                                        <button className="btn btn-sm btn-outline-primary me-2">Edit</button>
                                        <button className="btn btn-sm btn-outline-danger">Delete</button>
                                    </td>
                                </tr>
                                <tr>
                                    <td>3</td>
                                    <td>Event Videography</td>
                                    <td>Videography</td>
                                    <td>4 hours</td>
                                    <td>$400</td>
                                    <td><span className="badge bg-success">Active</span></td>
                                    <td>2024-01-08</td>
                                    <td>
                                        <button className="btn btn-sm btn-outline-primary me-2">Edit</button>
                                        <button className="btn btn-sm btn-outline-danger">Delete</button>
                                    </td>
                                </tr>
                                <tr>
                                    <td>4</td>
                                    <td>Product Photography</td>
                                    <td>Commercial</td>
                                    <td>3 hours</td>
                                    <td>$200</td>
                                    <td><span className="badge bg-success">Active</span></td>
                                    <td>2024-01-05</td>
                                    <td>
                                        <button className="btn btn-sm btn-outline-primary me-2">Edit</button>
                                        <button className="btn btn-sm btn-outline-danger">Delete</button>
                                    </td>
                                </tr>
                                <tr>
                                    <td>5</td>
                                    <td>Photo Editing</td>
                                    <td>Post-Production</td>
                                    <td>1 hour</td>
                                    <td>$50</td>
                                    <td><span className="badge bg-success">Active</span></td>
                                    <td>2024-01-03</td>
                                    <td>
                                        <button className="btn btn-sm btn-outline-primary me-2">Edit</button>
                                        <button className="btn btn-sm btn-outline-danger">Delete</button>
                                    </td>
                                </tr>
                                <tr>
                                    <td>6</td>
                                    <td>Drone Photography</td>
                                    <td>Aerial</td>
                                    <td>2 hours</td>
                                    <td>$300</td>
                                    <td><span className="badge bg-success">Active</span></td>
                                    <td>2024-01-01</td>
                                    <td>
                                        <button className="btn btn-sm btn-outline-primary me-2">Edit</button>
                                        <button className="btn btn-sm btn-outline-danger">Delete</button>
                                    </td>
                                </tr>
                                <tr>
                                    <td>7</td>
                                    <td>Family Session</td>
                                    <td>Photography</td>
                                    <td>1.5 hours</td>
                                    <td>$120</td>
                                    <td><span className="badge bg-success">Active</span></td>
                                    <td>2023-12-28</td>
                                    <td>
                                        <button className="btn btn-sm btn-outline-primary me-2">Edit</button>
                                        <button className="btn btn-sm btn-outline-danger">Delete</button>
                                    </td>
                                </tr>
                                <tr>
                                    <td>8</td>
                                    <td>Corporate Event</td>
                                    <td>Commercial</td>
                                    <td>6 hours</td>
                                    <td>$600</td>
                                    <td><span className="badge bg-success">Active</span></td>
                                    <td>2023-12-25</td>
                                    <td>
                                        <button className="btn btn-sm btn-outline-primary me-2">Edit</button>
                                        <button className="btn btn-sm btn-outline-danger">Delete</button>
                                    </td>
                                </tr>
                            </tbody>
                        </Table>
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