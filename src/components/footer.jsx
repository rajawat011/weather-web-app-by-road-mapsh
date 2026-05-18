

import { createContext, useContext } from "react"
import DataContext from "../App.jsx"

export default function Footer({inputRef, userLocation}) {

    return (
        <footer>
            <input type='text' placeholder='Brooklyn, NewYork, USA' name='location' ref={inputRef}/>
            <button onClick={userLocation}>Search</button>
        </footer>
    )
}