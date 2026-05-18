


export default function Header ({data, date}) {

    return (
        <header>
            <img src='public\location.jpg' width="25px"/>
            <p className="address">{data?.resolvedAddress}</p>
            <p className="date">( {date} )</p>
        </header>
    )
}