import axios from 'axios'
import { useEffect, useState } from 'react'


function App() {
  const [filePath,setFilePath] = useState("")
  const [coursesMonday,setCoursesMonday] = useState([])
  const [coursesTuesday,setCoursesTuesday] = useState([])
  const [coursesWednesday,setCoursesWednesday] = useState([])
  const [coursesThursday,setCoursesThursday] = useState([])
  const [coursesFriday,setCoursesFriday] = useState([])
  const [coursesSaturday,setCoursesSaturday] = useState([])
  const [coursesSunday,setCoursesSunday] = useState([])



  const days = {
    Monday:"จันทร์",
"Tuesday" :	"อังคาร"	,
"Wednesday" :	"พุธ"	,
"Thursday" :	"พฤหัสบดี"	,
"Friday" :	"ศุกร์"	,
"Saturday" :	"เสาร์"	,
"Sunday" :	"อาทิตย์"	

  }

const onUploadFile = async(e) =>{


const formData = new FormData();
formData.append("file", e.target.files[0]);

 const {data} = await axios.post("http://localhost:3000/upload",formData)

  setFilePath(data)
getCourses(data)
  }

const getCourses = async(path)=>{
const {data} = await axios.get("http://localhost:3000/courses/" + path)
const monday = findCoursesByDay(data,days.Monday)
const tuesday = findCoursesByDay(data,days.Tuesday)
const wednesday = findCoursesByDay(data,days.Wednesday)
const thursday = findCoursesByDay(data,days.Thursday)
const friday = findCoursesByDay(data,days.Friday)
const saturday = findCoursesByDay(data,days.Saturday)
const sunday = findCoursesByDay(data,days.Sunday)
setCoursesMonday(monday)
setCoursesTuesday(tuesday)
setCoursesWednesday(wednesday)
setCoursesThursday(thursday)
setCoursesFriday(friday)
setCoursesSaturday(saturday)
setCoursesSunday(sunday)
}

const findCoursesByDay = (allCourses,day) =>{
  return allCourses.filter(c=>c["วัน"] === day)
}

const previewCourses = (Courses,day)=>{
  if(Courses.length ===0 )return
return (
   <div>
    <h2>{day}</h2>
      {Courses.map(c=>(
        <>
        <p>รหัสคีย์วิชา : {c["รหัสคีย์วิชา"]}</p>
        <p>รหัสวิชา : {c["รหัสวิชา"]}</p>
        <p>ชื่อวิชาภาษาไทย : {c["ชื่อวิชาภาษาไทย"]}</p>
        <p>ชื่อวิชา : {c["ชื่อวิชา"]}</p>
        <p>หน่วยกิต : {c["หน่วยกิต"]}</p>
        <p>ตอน : {c["ตอน"]}</p>
        <p>ผู้สอน : {c["ผู้สอน"]}</p>
        <p>วัน-เวลา เรียน : {c["วัน-เวลา เรียน"]}</p>
         <p>ห้องเรียน : {c["ห้องเรียน"]}</p>
        </>
      ))}
    </div>
)
}
  return (
    <>
    <div>
      <input type='file' onChange={onUploadFile}/>
    </div>
    <div>
     {previewCourses(coursesMonday,days.Monday)}
     {previewCourses(coursesTuesday,days.Tuesday)}
     {previewCourses(coursesWednesday,days.Wednesday)}
     {previewCourses(coursesThursday,days.Thursday)}
     {previewCourses(coursesFriday,days.Friday)}
     {previewCourses(coursesSaturday,days.saturday)}
     {previewCourses(coursesSunday,days.Sunday)}
    </div>
    </>
   
  )
}



export default App
