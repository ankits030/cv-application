import './App.css';
import GeneralInfo from './components/GeneralInfo';
import Education from './components/Education';
import Experience from './components/Experience';
function App()
{
  return(
    <div className="App">
      <h1>Cv</h1>
      <GeneralInfo />
      <Education />
      <Experience />

    </div>
  );

}
export default App;