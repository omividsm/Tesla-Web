import Navbar from './navbar';
import { AuthProvider } from '../context/authcontext';

export default function NavbarPage(){
    return(
        <AuthProvider>
            <Navbar />
        </AuthProvider>
        
    );
}