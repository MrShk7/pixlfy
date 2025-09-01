import { Layout } from "../../components/layout/layoutbuilder"
import './builder.css'
import Downarrow from "../../assets/images/downarrow.svg"
import Desktop from "../../assets/images/desktop-icon.svg"
import Table from "../../assets/images/tablet-icon.svg"
import Mobile from "../../assets/images/mobile-icon.svg"
import Square from "../../assets/images/Pen-New-Square.svg"
import Rightarrow from "../../assets/images/arrow-right.svg"
import Galleryicon from "../../assets/images/Gallery-icon.svg"
import Buildertable from "../../assets/images/builder-table.svg"
import Builderdesktop from "../../assets/images/Builder-desktop.svg"
import Buildermobile from "../../assets/images/Builder-mobile.svg"
import Home from "../Home"

export const WebisteBuilder = () => {
    return (
        <Layout>
            <div className="main-content">
                <header className="builder-main-header">
                    <nav>
                        <div className="nav-logo">
                            <h1>Home
                                <img src={Downarrow} alt="" />
                            </h1>
                        </div>
                        <div className="device-main-box">
                            <div className="device-box">
                                <button className="active">
                                    <img src={Desktop} alt="" />
                                </button>
                                <button>
                                    <img src={Table} alt="" />
                                </button>
                                <button>
                                    <img src={Mobile} alt="" />
                                </button>
                            </div>
                            <div className="edit-btn">
                                <button>
                                    <img src={Square} alt="" />
                                    Edit
                                </button>
                            </div>
                        </div>
                    </nav>
                </header>
                <div className="main-content-box">
                    <div className="content-sidebar">
                        <div className="sidebar-list-box">
                            <div className="header-list">
                                <span>
                                    Header
                                </span>
                                <ul className="head-list">
                                    <li>
                                        <a href="#">
                                            <img src={Rightarrow} alt="" />
                                            Announcement Bar
                                        </a>
                                    </li>
                                    <li>
                                        <a href="#">
                                            <img src={Rightarrow} alt="" />
                                            Header
                                        </a>
                                    </li>
                                </ul>
                            </div>
                            <div className="header-list">
                                <span>
                                    <img src={Rightarrow} alt="" />
                                    About Your Self
                                </span>
                                <ul className="head-list">
                                    <li>
                                        <a href="#" className="title-list-text">
                                            Title
                                        </a>
                                        <div className="tempalate-logo">
                                            <div className="account-type">
                                                <div className="account-option active">
                                                    <span className="icon"><img src={Galleryicon} alt="" /></span>
                                                    <h6>Upload Logo</h6>
                                                    <small>Size : 2 MB  & Type : JPG, PNG  & JPEG</small>
                                                </div>
                                                <a href="#" className="title-list-text">
                                                    Logo
                                                </a>
                                                <div className="account-option">
                                                    <span className="icon"><img src={Galleryicon} alt="" /></span>
                                                    <h6>Upload Logo</h6>
                                                    <small>Size : 2 MB  & Type : JPG, PNG  & JPEG</small>
                                                </div>
                                            </div>
                                        </div>
                                    </li>
                                    <li>
                                        <a href="#">
                                            <img src={Rightarrow} alt="" />
                                            scroller
                                        </a>
                                    </li>
                                    <li>
                                        <a href="#">
                                            <img src={Rightarrow} alt="" />
                                            Service
                                        </a>
                                    </li>
                                    <li>
                                        <a href="#">
                                            <img src={Rightarrow} alt="" />
                                            My Portfolio
                                        </a>
                                    </li>
                                    <li>
                                        <a href="#">
                                            <img src={Rightarrow} alt="" />
                                            Customer Review
                                        </a>
                                    </li>
                                    <li>
                                        <a href="#">
                                            <img src={Rightarrow} alt="" />
                                            Contact Us
                                        </a>
                                    </li>
                                </ul>
                            </div>
                            <div className="header-list">
                                <span>
                                    Footer
                                </span>
                                <ul className="head-list">
                                    <li>
                                        <a href="#">
                                            <img src={Rightarrow} alt="" />
                                            Newsletter
                                        </a>
                                    </li>
                                    <li>
                                        <a href="#">
                                            <img src={Rightarrow} alt="" />
                                            Footer
                                        </a>
                                    </li>
                                    <li>
                                        <a href="#">
                                            <img src={Rightarrow} alt="" />
                                            Copy Right
                                        </a>
                                    </li>
                                </ul>
                            </div>
                            <div className="builder-form-box">
                                <form action="">
                                    <div className="builder-input-form">
                                        <div className="builder-input-box">
                                            <div className="builder-input">
                                                <label>
                                                    Title
                                                </label>
                                                <input type="text" placeholder="Hi, I am Daniel Rivers" />
                                            </div>
                                            <div className="builder-input">
                                                <label>
                                                    Description
                                                </label>
                                               <textarea name="" id="" rows={5} cols={5} placeholder="Hi, I am Daniel Rivers"></textarea>
                                            </div>

                                             <div className="builder-input">
                                                <label>
                                                    Button
                                                </label>
                                                <input type="text" placeholder="Book PhotoShoot Now" />
                                            </div>

                                             <div className="account-type">
                                                <a href="#" className="title-list-text">
                                                    Photo
                                                </a>
                                                <div className="account-option">
                                                    <span className="icon"><img src={Galleryicon} alt="" /></span>
                                                    <h6>Upload Logo</h6>
                                                    <small>Size : 2 MB  & Type : JPG, PNG  & JPEG</small>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </form>
                            </div>
                            <strong>Hero Section</strong>
                            <div className="builder-form-box">
                                <form action="">
                                    <div className="builder-input-form">
                                        <div className="builder-input-box">
                                            <div className="builder-input">
                                                <label>
                                                    Title
                                                </label>
                                                <input type="text" placeholder="Hi, I am Daniel Rivers" />
                                            </div>
                                            <div className="builder-input">
                                                <label>
                                                    Description
                                                </label>
                                               <textarea name="" id="" rows={5} cols={5} placeholder="Hi, I am Daniel Rivers"></textarea>
                                            </div>

                                             <div className="builder-input">
                                                <label>
                                                    Button
                                                </label>
                                                <input type="text" placeholder="Book PhotoShoot Now" />
                                            </div>
                                             <div className="builder-input">
                                                <label>
                                                    Photo Size
                                                </label>
                                                <div className="builder-device-box">
                                                    <ul>
                                                        <li className="active">
                                                            <button>
                                                                <img src={Builderdesktop} alt="" />
                                                            </button>
                                                        </li>
                                                        <li>
                                                            <button>
                                                                <img src={Buildertable} alt="" />
                                                            </button>
                                                        </li>
                                                        <li>
                                                            <button>
                                                                <img src={Buildermobile} alt="" />
                                                            </button>
                                                        </li>
                                                    </ul>
                                                </div>
                                            </div>

                                             <div className="account-type">
                                                <a href="#" className="title-list-text">
                                                    Photo
                                                </a>
                                                <div className="account-option photo-option">
                                                    <h6>Select from Portfolio</h6>
                                                </div>
                                            </div>
                                             <div className="account-type">
                                                <a href="#" className="title-list-text">
                                                    Photo 1
                                                </a>
                                                <div className="account-option photo-option">
                                                    <h6>Select from Portfolio</h6>
                                                </div>
                                            </div>
                                             <div className="account-type">
                                                <a href="#" className="title-list-text">
                                                    Photo 2
                                                </a>
                                                <div className="account-option photo-option">
                                                    <h6>Select from Portfolio</h6>
                                                </div>
                                            </div>
                                             <div className="account-type">
                                                <a href="#" className="title-list-text">
                                                    Photo 3
                                                </a>
                                                <div className="account-option photo-option">
                                                    <h6>Select from Portfolio</h6>
                                                </div>
                                            </div>
                                            <div className="add-photo">
                                                <button>+ Add Photo</button>
                                            </div>
                                        </div>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                    <div className="builder-main-content desktop-box tablate-box">
                        <Home />
                    </div>
                </div>
            </div>
        </Layout>
    )
}