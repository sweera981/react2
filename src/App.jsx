import StudentCard from './component/StudentCard'; 
import Skills from './component/Skills';
import './App.css';

function App() {
  return(
    <div className="main-container"> 
      <h1>Welcome to Futureplix</h1>
      <p className="subtitle">Learning React Step by Step 🚀</p>
       <StudentCard/>
       <Skills/>
       <div className="buttons-section">
            <button className="btn-primary">Join Futureplix</button>
            <button className="btn-secondary">Learn React</button>
         </div>
        <p className='datetime-container'>Date:{new Date().toLocaleDateString('en-GB')} | Time:{new Date().toLocaleTimeString('en-GB')}</p>
        <footer className='footer'>
        <div className='footer-text'>Made with ❤️ using React.js</div>
        </footer>
       </div>
         
     );
 }
 export default App;

