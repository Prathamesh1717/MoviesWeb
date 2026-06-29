import Netflix from './Components/Netflix';
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

const App =() => {
  
  return (
    <section className='container'>
      <h1 className='card-heading'>List of Netflix Shows</h1>
    <Netflix />
    </section>
  );
  
};

export default App

