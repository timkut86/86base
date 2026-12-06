export default function alertwindow(title: String, text: String){
    return(<>
    <div className="alertwindow">
        <div className="alert_window">
            <h2 className="fwt">{title}</h2>
            <p className="fw4">{text}</p>
            <button>OK</button>
        </div>
    </div>
    </>)
}