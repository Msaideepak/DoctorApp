import './Styles.css'
function Doctorcard({name,specialization,gender}) {
  return (
    <div className='doctorcard'>
        <div>
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSQNEbTavcavKe6-1QDv2vhhDdxVa0XkF_UYg&s" width="100"/>
        </div>
        <h1>{name}</h1>
        <div>{specialization}</div>
        <p>{gender}</p>
        <button>View more</button>
    </div>
  )
}

export default Doctorcard