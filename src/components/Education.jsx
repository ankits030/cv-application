import { useState } from 'react';
import '../styles/Education.css';
function Education(){
    const [entries, setEntries]=useState([]);
    const [FormData, setFormData]=useState({school: '', title:'', date:''});
    const [isEditing, setisEditing]=useState(false);

    function handleChange(e){
        const{name,value}=e.target;
        setFormData((prev)=>({...prev, [name]:value}));
    }
  function handleSubmit(e){
    e.preventDefault();
    setEntries((prev)=>[...prev,FormData]);
    setFormData({school:'',title:'',date:''});
    setisEditing(false);

  }
  return(
    <div className="education">
        <h2>Education</h2>
        {entries.map((entry, index)=> (
            <div key={index}>
                <p><b>{entry.school}</b>- {entry.title}</p>
                <p>{entry.date}</p>
            </div>
        ))}
     {isEditing ? (
        <form onSubmit={handleSubmit}>
        <input name="school" placeholder="school" value={FormData.school} onChange={handleChange} />
        <input name="title" placeholder="title of study" value={FormData.title} onChange={handleChange} />
<input name="date" placeholder="date of study" value={FormData.date} onChange={handleChange} />
       <button type="submit">add</button> </form>
     ):(
        <button onClick={()=>setisEditing(true)}>Add education</button>
     )}   
    </div>
  );
}
export default Education