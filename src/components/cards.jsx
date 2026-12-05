function Card(props){
    return <div className="classcard">
        <img src={props.img} alt="" />
        <h1>{props.name}, {props.age}</h1>
        <p>Lorem ipsum dolor, sit lorem htis</p>
        <button>click me</button>
        </div>
}

export default Card;