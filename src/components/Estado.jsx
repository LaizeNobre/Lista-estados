import './Estado.css'

function Estado (props) {
    return (
        <div className='cardEstado'>
            <h1>{props.sigla}</h1>
            <span>{props.key}</span>
            <p><strong>{props.nome}</strong></p>
            <p>{props.regiao}</p>
        </div>
    )
}


export default Estado