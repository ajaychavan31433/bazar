import PublicNavbar from '../public/home/PublicNavbar'
import PublicFooter from '../public/home/PublicFooter'
import { Outlet } from 'react-router-dom'

const PublicLayout = () => {
    return <div>
        <PublicNavbar />
        <Outlet />
        <PublicFooter />
    </div>
}

export default PublicLayout