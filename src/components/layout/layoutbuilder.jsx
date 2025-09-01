import { Sidebar } from "../sidebar";
import { SidebarTwo } from "../sidebar/builder";

export const Layout = ({ children }) => {
    return (
        <>
            <div className="page builder-page">
                <SidebarTwo />
                {children}
            </div>
        </>
    )
}