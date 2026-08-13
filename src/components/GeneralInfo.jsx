import { useState } from 'react';
import '../styles/GeneralInfo.css';

function GeneralInfo(){
    const[FormData, setFormData]= useState({
        name : '',
        email: '',
        phone: ''
    })
    const[isEditing, setisEditing]= useState(true);
    function handleChange(e){
        const {name, value}=e.target;
        setFormData((prev)=>({...prev, [name]:value}));
    }
    function handleSubmit(e){
        e.preventDefault();
        setisEditing(false);
    }
    function handleEdit(){
        setisEditing(true);
    }
   if (isEditing){
    return(<form onSubmit={handleSubmit} className="general-info">
        <input 
        name="name"
        placeholder="full name"
        value={FormData.name}
       onChange={handleChange}

        />
       <input 
        name="email"
        placeholder="email"
        value={FormData.email}
       onChange={handleChange}

        /> 
        <input 
        name="phone"
        placeholder="phone no"
        value={FormData.phone}
       onChange={handleChange}

        />
       <button type="submit">submit</button> 
        </form>
        )
   }
   return(
    <div className="general-info">
        <h2>{FormData.name}</h2>
        <p>{FormData.email}</p>
        <p>{FormData.phone}</p>
        <button onClick={handleEdit}>Edit</button>
    </div>
   ) ;
}
export default GeneralInfo;
