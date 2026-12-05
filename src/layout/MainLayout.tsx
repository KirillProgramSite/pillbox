import { Outlet } from 'react-router-dom';
import Header from '../components/Header/Header';
import Footer from '../components/Footer/Footer';

const MainLayout = () => {
    return (
        <>
            <Header />

            <main className="container">
                <Outlet />
            </main>

            <Footer />
        </>
    );
};

export default MainLayout;