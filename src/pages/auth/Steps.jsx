import React from 'react'
import '../../assets/css/Login.css'
import CheckCircle from '../../assets/images/Check-Circle.svg'

export const Steps = () => {

    return (
        <div className="page stap-page">
            <section className="stap-wrapper">
                <div className="tabs-wrapper">
                    <div className="left-stap-box">
                        <ul>
                            <li>
                                <div className="icon-box">
                                    <img src={CheckCircle} alt="" />
                                </div>
                                <div className="list-text-box">
                                    <span>Step 1</span>
                                    <h6>About Your Profession</h6>
                                </div>
                            </li>
                            <li>
                                <div className="icon-box">
                                    <img src={CheckCircle} alt="" />
                                </div>
                                <div className="list-text-box">
                                    <span>Step 2</span>
                                    <h6>About Your Profession</h6>
                                </div>
                            </li>
                            <li>
                                <div className="icon-box">
                                    <img src={CheckCircle} alt="" />
                                </div>
                                <div className="list-text-box">
                                    <span>Step 3</span>
                                    <h6>About Your Profession</h6>
                                </div>
                            </li>
                            <li className='last-stap'>
                                <div className="icon-box">
                                    <img src={CheckCircle} alt="" />
                                </div>
                                <div className="list-text-box">
                                    <span>Step 4</span>
                                    <h6>About Your Profession</h6>
                                </div>
                            </li>
                        </ul>
                    </div>
                    <div className="stap-right-box">
                        <div className="stap-title-box">
                            <h1>
                                My Portfolio
                            </h1>
                            <p>Showcase your best work (Max 10)</p>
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
                            </div>
                            <div class="input-btn">
                                <button class="back">
                                    <img src="/src/assets/images/back-arrow.svg" alt="" />
                                </button>
                                <button>Next</button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default Steps 