import { Sidebar } from "../sidebar";

export const Layout = ({ children }) => {
    return (
        <>
            <div className="page service-page">
                <Sidebar />
                {children}
            </div>
        </>
    )
}