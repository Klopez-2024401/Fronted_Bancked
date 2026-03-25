import { Convertidor } from '../components/convertidor/Convertidor.jsx';
import { Navbar } from '../components/navbar/Navbar.jsx';
import { Estudiante } from '../estudiante/estudiante.jsx';

export const App = () => {
    return (
        <main>
            <Navbar />
            <Convertidor />
            <Estudiante />
        </main>
    );
}