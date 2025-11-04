

import './App.css';

import { BiMessageAltDetail } from 'react-icons/bi';
import { TbLockPassword } from 'react-icons/tb';
import { FaGoogle } from 'react-icons/fa';



function App() {
  return (
    <div className='dad'>
      <div className='container'>
        <div className='cont1'>
          <img src='src/assets/task.png' alt='Task Image' />
        </div>
        
        <div className='cont2'>
          <h2>Welcome Back</h2>
          <p>Sign in to your account</p>
          <form>
            <label htmlFor="email">
              <BiMessageAltDetail size={20} color="#555" />
              Email:<br />
              <input type="text" id="email" placeholder="domat@example.com" /><br />
            </label>
            <label htmlFor="password">
                <TbLockPassword size={20} color="#555" />
                 Password:<br />
              <input type="password" id="password" placeholder="Enter your password" /><br />
            </label>
            <div style={{ display: 'flex',gap:'50px', alignItems: 'center' }}>
              <label>
                <input type="checkbox" id="rememberMe" />
                Remember Me
              </label>
              <a href="#" style={{color:'#008D5A'}}>Forgot Password?</a>
            </div><br />
            <button type="submit">Login</button>
            <p>or</p><br />
            <button type="submit"><FaGoogle size={20} color="#555" />Sign in with Google</button>
          </form>
        </div>
        
      </div>
    </div>
  );
}

export default App;