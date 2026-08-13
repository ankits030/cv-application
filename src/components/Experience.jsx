import { useState } from 'react';
import '../styles/Experience.css';
function Experience(){
    const [entries, setEntries]=useState([]);
    const [FormData, setFormData]=useState({job: '', position:'', date:''});
    const [isEditing, setisEditing]=useState(false);

    function handleChange(e){
        const{name,value}=e.target;
        setFormData((prev)=>({...prev, [name]:value}));
    }
  function handleSubmit(e){
    e.preventDefault();
    setEntries((prev)=>[...prev,FormData]);
    setFormData({job:'',position:'',date:''});
    setisEditing(false);

  }
  return(
    <div className="experience">
        <h2>Experience</h2>
        {entries.map((entry, index)=> (
            <div key={index}>
                <p><b>{entry.job}</b>- {entry.position}</p>
                <p>{entry.date}</p>
            </div>
        ))}
     {isEditing ? (
        <form onSubmit={handleSubmit}>
        <input name="job" placeholder="job" value={FormData.job} onChange={handleChange} />
        <input name="position" placeholder="Your position" value={FormData.position} onChange={handleChange} />
<input name="date" placeholder="date of study" value={FormData.date} onChange={handleChange} />
       <button type="submit">add</button> </form>
     ):(
        <button onClick={()=>setisEditing(true)}>Add Experience</button>
     )}   
    </div>
  );
}
export default Experience