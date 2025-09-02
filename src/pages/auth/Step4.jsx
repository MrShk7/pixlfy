import React, { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router'
import '../../assets/css/Login.css'
import CheckCircle from '../../assets/images/Check-Circle.svg'
import { useAuth } from '../../hooks/useAuth'
import { assetsAPI } from '../../services/api'

export const Step4 = () => {
    const [uploadedImages, setUploadedImages] = useState([])
    const navigate = useNavigate()
    const fileInputRef = useRef(null)
    const { user, isLoading, updateUserProfile, isNewUser } = useAuth();

    // Redirect to dashboard if user is not new
    useEffect(() => {
        if (!isNewUser) {
            navigate('/dashboard');
        }
    }, [isNewUser, navigate]);

    // Load data from localStorage on component mount
    useEffect(() => {
        const savedData = localStorage.getItem('step4Data')
        if (savedData) {
            try {
                const parsedData = JSON.parse(savedData)
                setUploadedImages(parsedData.uploadedImages || [])
            } catch (error) {
                console.error('Error parsing step4 data:', error)
            }
        }
    }, [])

    const handleImageUpload = (files) => {
        setUploadedImages(prev => [...prev, ...files])
    }

    const handleBack = () => {
        navigate('/step3')
    }

    const handleComplete = async () => {
        try {
            // Store step data in localStorage
            localStorage.setItem('step4Data', JSON.stringify({ uploadedImages }))

            // Get all registration data from localStorage
            const step1Data = localStorage.getItem('step1Data');
            const step2Data = localStorage.getItem('step2Data');
            const step3Data = localStorage.getItem('step3Data');

            // Parse the data
            const step1 = step1Data ? JSON.parse(step1Data) : {};
            const step2 = step2Data ? JSON.parse(step2Data) : {};
            const step3 = step3Data ? JSON.parse(step3Data) : {};

            // Upload portfolio images to get URLs
            let portfolioImages = [];
            if (uploadedImages.length > 0) {
                try {
                    const uploadResult = await assetsAPI.uploadMultiple(uploadedImages);
                    console.log({ uploadResult });
                    if (uploadResult.data && uploadResult.data.data.files) {
                        // Use the returned paths from the API
                        portfolioImages = await uploadResult.data.data.files.map((file) => ({
                            url: file.path,
                            uploadType: 'manual'
                        }));
                    }
                } catch (uploadError) {
                    console.error('Error uploading images:', uploadError);
                    // Fallback to local URLs if upload fails
                    portfolioImages = uploadedImages.map((image) => ({
                        url: image.preview || image.url || URL.createObjectURL(image),
                        uploadType: 'manual'
                    }));
                }
            }
            console.log({ portfolioImages })
            // Combine all user data according to the model structure
            const userData = {
                id: user._id || user.id,
                email: user.email,
                username: step1.username || '',
                accountType: step1.accountType || 'freelancer',
                natureOfPhotography: step1.natureOfPhotography || [],
                yearsOfExperience: step1.yearsOfExperience || 0,
                name: step2.name || '',
                studioName: step2.studioName || '',
                phone: step2.phone || '',
                country: step2.country || '',
                city: step2.city || '',
                bio: step2.bio || '',
                socialLinks: {
                    instagram: step3.instagram || '',
                    facebook: step3.facebook || '',
                    twitter: step3.twitter || '',
                    linkedin: step3.linkedin || '',
                    website: step3.website || ''
                },
                portfolioImages: portfolioImages,
                isNew: false,
                isEmailVerified: true
            };
            console.log({ userData })
            // Call the update user API
            const result = await updateUserProfile(userData);

            if (result.meta.requestStatus === 'fulfilled') {
                // Clear all step data after successful registration
                localStorage.removeItem('step1Data');
                localStorage.removeItem('step2Data');
                localStorage.removeItem('step3Data');
                localStorage.removeItem('step4Data');
                localStorage.removeItem('userEmail');
                localStorage.removeItem('isNewUser');

                // Redirect to dashboard
                navigate('/dashboard');
            }
        } catch (error) {
            console.error('Error completing registration:', error);
        }
    }

    return (
        <div>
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
                                    <h6>About Studio/Self</h6>
                                </div>
                            </li>
                            <li>
                                <div className="icon-box">
                                    <img src={CheckCircle} alt="" />
                                </div>
                                <div className="list-text-box">
                                    <span>Step 3</span>
                                    <h6>Social Handles</h6>
                                </div>
                            </li>
                            <li className='last-stap'>
                                <div className="icon-box">
                                    <img src={CheckCircle} alt="" />
                                </div>
                                <div className="list-text-box">
                                    <span>Step 4</span>
                                    <h6>Portfolio</h6>
                                </div>
                            </li>
                        </ul>
                    </div>
                    <div className="stap-right-box">
                        <div className="stap-title-box form-title">
                            <h1>
                                My Portfolio
                            </h1>
                            <p className="form-subtitle">Showcase your best work (Max 10)</p>
                        </div>
                        <div className="photos">
                            <div className="photo-title">
                                <h4>
                                    Photos
                                </h4>
                            </div>
                            <div
                                className="upload-box dropbox-area"
                                style={{
                                    border: '2px dashed #ccc',
                                    borderRadius: '10px',
                                    padding: '30px',
                                    textAlign: 'center',
                                    cursor: uploadedImages?.length >= 10 ? 'not-allowed' : 'pointer',
                                    background: uploadedImages?.length >= 10 ? '#f8f8f8' : '#fff'
                                }}
                                onDragOver={e => {
                                    e.preventDefault();
                                    if (uploadedImages?.length < 10) {
                                        e.currentTarget.style.borderColor = '#007bff';
                                        e.currentTarget.classList.add('dragover');
                                    }
                                }}
                                onDragLeave={e => {
                                    e.preventDefault();
                                    e.currentTarget.style.borderColor = '#ccc';
                                    e.currentTarget.classList.remove('dragover');
                                }}
                                onDrop={e => {
                                    e.preventDefault();
                                    e.currentTarget.style.borderColor = '#ccc';
                                    e.currentTarget.classList.remove('dragover');
                                    if (uploadedImages?.length >= 10) return;
                                    const files = Array.from(e.dataTransfer.files);
                                    handleImageUpload(files);
                                }}
                                onClick={() => {
                                    if (uploadedImages?.length < 10) fileInputRef.current.click();
                                }}
                            >
                                <div className="upload-img">
                                    <img src="/src/assets/images/gallery.svg" alt="" />
                                </div>
                                <div className="upload-content">
                                    <h5>
                                        {uploadedImages?.length >= 10 ? 'Maximum 10 images uploaded' : 'Upload Photo'}
                                    </h5>
                                    <p>
                                        Max 10 images. Each ≤ 10MB. JPG, PNG only.
                                    </p>
                                    <input
                                        type="file"
                                        accept="image/png, image/jpeg, image/jpg"
                                        multiple
                                        style={{ display: 'none' }}
                                        ref={fileInputRef}
                                        onChange={e => {
                                            const files = Array.from(e.target.files);
                                            handleImageUpload(files);
                                            e.target.value = '';
                                        }}
                                        disabled={uploadedImages?.length >= 10}
                                    />
                                </div>
                            </div>
                            <div className="photo-grid">
                                {console.log({ uploadedImages })}
                                {uploadedImages && uploadedImages.length > 0 ? (
                                    uploadedImages.map((img, idx) => {
                                        return (
                                            <div key={idx} className="photo-preview">
                                                <img
                                                    src={img.preview || img.url || URL.createObjectURL(img)}
                                                    alt={`Uploaded ${idx + 1}`}
                                                    style={{ width: '100%', height: 'auto', objectFit: 'cover' }}
                                                />
                                            </div>
                                        )
                                    })
                                ) : (
                                    <p style={{ color: '#aaa', width: '100%' }}>No images uploaded yet.</p>
                                )}
                            </div>
                            <div className="input-btn">
                                <button className="back" onClick={handleBack}>
                                    <img src="/src/assets/images/back-arrow.svg" alt="" />
                                </button>
                                <button onClick={handleComplete} disabled={isLoading}>
                                    {isLoading ? 'Completing...' : 'Complete Setup'}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}