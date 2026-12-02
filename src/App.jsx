import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { BrowserRouter as Router, useLocation } from 'react-router-dom';

import { useRoutes } from './Routes';
import Footer from './components/Footer';
import Header from './components/Header';

import { fetchAuthUser, isAuthenticated } from './redux/slices/userAuthSlice';

import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import './styles/App.scss';

const titles = {
    '/about': 'About',
    '/contact': 'Contact',
    '/signin': 'Sign in',
    '/signup': 'Sign up',
    '/add_car': 'Add car',
    '/version': 'Version',
};

function TitleSync() {
    const { pathname } = useLocation();
    const page = titles[pathname] || (pathname.startsWith('/cars/') && 'Edit car');
    React.useEffect(() => {
        document.title = page ? `${page} | Dream Car` : 'Dream Car';
    }, [page]);
    if (pathname === '/version') return null;
    return <h1 className='visually-hidden'>{page || 'Dream Car'}</h1>;
}

function App() {
    const dispatch = useDispatch();
    const isAuth = useSelector(isAuthenticated);
    const theme = useSelector((state) => state.changeTheme.theme);

    React.useEffect(() => {
        if (localStorage.getItem('token')) dispatch(fetchAuthUser());
    }, [dispatch]);

    const routes = useRoutes(isAuth);

    return (
        <div
            className='App'
            id={theme}>
            <div className='container'>
                <Router>
                    <TitleSync />
                    <Header />
                    {routes}
                </Router>
                <Footer />
            </div>
            <ToastContainer />
        </div>
    );
}

export default App;
