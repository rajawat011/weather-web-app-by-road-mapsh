

import { createContext, useContext } from "react"
import DataContext from "../App.jsx"

export default function Header() {

   
    return (
        <header>
            <img src='public\location.jpg' width="30px"/>
            <input type='text' placeholder='Brooklyn, NewYork, USA' name='location'/>
            <button>Search</button>
        </header>
    )
}