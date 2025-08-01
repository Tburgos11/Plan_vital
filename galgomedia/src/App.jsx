import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

function calcularEdad(fechaNacimiento) {
  const hoy = new Date();
  const nacimiento = new Date(fechaNacimiento);
  let edad = hoy.getFullYear() - nacimiento.getFullYear();
  const m = hoy.getMonth() - nacimiento.getMonth();
  if (m < 0 || (m === 0 && hoy.getDate() < nacimiento.getDate())) {
    edad--;
  }
  return edad;
}

function App() {
  const [usuarios, setUsuarios] = useState([]);
  const [valorConsulta, setValorConsulta] = useState('');
  const [contratos, setContratos] = useState([]);

  useEffect(() => {
    axios.get('https://randomuser.me/api/?results=2')
      .then(res => {
        setUsuarios(res.data.results);
      });
  }, []);

  const calcularValores = () => {
    const valor = parseFloat(valorConsulta) || 0;
    const nuevosContratos = usuarios.map(u => {
      const edad = calcularEdad(u.dob.date);
      let porcentajeAplicado = edad > 40 ? 50 : Math.floor(Math.random() * 51) + 50; 
      const valorCalculado = valor * (porcentajeAplicado / 100);
      return {
        nombre: `${u.name.first} ${u.name.last}`,
        email: u.email,
        usuario: u.login.username,
        nacimiento: new Date(u.dob.date).toLocaleDateString(),
        edad,
        valorConsulta: valor,
        porcentaje: porcentajeAplicado,
        valorCalculado: valorCalculado.toFixed(2)
      };
    });
    setContratos(nuevosContratos);
  };

  return (
    <div className="App">
      <h1>Contratos Médicos</h1>
      <div>
        <label>
          Valor consulta médica:&nbsp;
          <input
            type="number"
            value={valorConsulta}
            onChange={e => setValorConsulta(e.target.value)}
            min="0"
          />
        </label>
        <button onClick={calcularValores}>Calcular</button>
      </div>
      <table border="1" style={{ marginTop: '20px', width: '100%', textAlign: 'left' }}>
        <thead>
          <tr>
            <th>Nombre completo</th>
            <th>Email</th>
            <th>Nombre de Usuario</th>
            <th>Fecha de nacimiento</th>
            <th>Edad</th>
            <th>Valor consulta</th>
            <th>Porcentaje Aplicado</th>
            <th>Valor calculado</th>
          </tr>
        </thead>
        <tbody>
          {contratos.map((c, idx) => (
            <tr key={idx}>
              <td>{c.nombre}</td>
              <td>{c.email}</td>
              <td>{c.usuario}</td>
              <td>{c.nacimiento}</td>
              <td>{c.edad}</td>
              <td>{c.valorConsulta}</td>
              <td>{c.porcentaje}%</td>
              <td>{c.valorCalculado}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;

/*modificar este App para que use una Api desde esta url https://randomuser.me/api para obtener 2 datos aleatorios
Usar los datos obtenidos para crear 2 contratos 
mostrar en una tabla en este formato 
Nombre completo, Email, Nombre de Usuario, Fecha de nacimeinto, Edad, Valor consulta, Porcentaje Aplicado, Valor calculado

Calculo de valor de consultas:
Ingresar valor de consulta medica
AL hacer click en boto calcular se debe calcular el porcentaje aleatorio entre 50-100,
 un valor calculado se obtine multiplicando el calor ingresado de la consulta medica por el porcentaje , 
 si el usuario es mayor a 40 años su porcentaje sera de 50%
*/