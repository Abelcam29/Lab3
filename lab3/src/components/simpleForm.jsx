import { useEffect, useState } from 'react';
import { Message } from './message';

export const SimpleForm = () => {
    const [formState, setFormState] = useState({
        matricula: '',
        nombre: '',
        apellidos: '',
        edad: '',
        universidad: '',
        carrera: ''
    });
    const [submitted, setSubmitted] = useState(false);

const {matricula, nombre, apellidos, edad, universidad, carrera } = formState;

const onInputChange = ({ target }) => {
    const { name, value } = target;
    setFormState({
        ...formState, [name]: value
    });
}

const handleSubmit = () => {
    setSubmitted(true);
}
useEffect(() => {
    // console.log('useEffect called!');
}, []);
useEffect(() => {
    // console.log('formState changed!');
}, [formState]);
useEffect(() => {
    // console.log('email changed!');
}, [edad]);
return (
    <div className="main-bg" style={{ minHeight: '100vh' }}>
        <div className="login-container">
            <div className="container-content">
                <h1 className="text-whitesmoke text-c logo-badge">Form</h1>
                <p className="text-whitesmoke text-c line-b margin-b-md">Formulario de Registro</p>
                
                <input type="text" className='form-control margin-b-sm' placeholder='Matrícula' name='matricula'
                    value={matricula}
                    onChange={onInputChange}
                />
                <input type="text" className="form-control margin-b-sm" placeholder='Nombre' name='nombre'
                    value={nombre}
                    onChange={onInputChange}
                />
                <input type="text" className="form-control margin-b-sm" placeholder='Apellidos' name='apellidos'
                    value={apellidos}
                    onChange={onInputChange}
                />
                <input type="number" className="form-control margin-b-sm" placeholder="Edad" name="edad"
                    value={edad}
                    onChange={onInputChange}
                />
                <input type="text" className="form-control margin-b-sm" placeholder="Universidad" name="universidad"
                    value={universidad}
                    onChange={onInputChange}
                />
                <input type="text" className='form-control margin-b-md' placeholder='Carrera' name='carrera'
                    value={carrera}
                    onChange={onInputChange}
                />
                
                <button className="button form-button button-l margin-b-md" onClick={handleSubmit}>
                    Enviar
                </button>
                
                {submitted && (
                    <div className="text-whitesmoke margin-t-md">
                        <p><strong>Matrícula:</strong> {matricula}</p>
                        <p><strong>Nombre:</strong> {nombre}</p>
                        <p><strong>Apellidos:</strong> {apellidos}</p>
                        <p><strong>Edad:</strong> {edad}</p>
                        <p><strong>Universidad:</strong> {universidad}</p>
                        <p><strong>Carrera:</strong> {carrera}</p>
                    </div>
                )}
                
                {
                    (nombre === 'secret') && <Message />
                }
            </div>
        </div>
    </div>
)
}