import AdminNavigation from "../components/adminpage/AdminNavigation";
import Footer from "../components/shared/Footer";

const AdminPage = () => {
    return (
        <>
            <div className="user-msg-instruction">
            <h2 id ="admin-message__title">Valued team member!</h2><br/>
            This is where you can manage official posts on behalf of the President. <br/>
            Use the menu below to either register a new post or edit existing ones when necessary.
            <br/>
            <h4>Menu Options</h4>
            <AdminNavigation/>
            <br/>
            Choose an option to proceed and help maintain the integrity and timeliness of our official communications.
            </div>
            
            <Footer/>
        </>
    )
}

export default AdminPage;