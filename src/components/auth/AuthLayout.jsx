import LoginSlider from "../LoginSlider"

export const AuthLayout = ({ children }) => {
    return (
        <div className="page login-page">
            <section className="login-wrapper">
                <div className="login-content-main">
                    <div className="login-content">
                        {children}
                    </div>
                </div>
                <LoginSlider />
            </section>
        </div>
    )
}