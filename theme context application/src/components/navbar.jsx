import React, { useContext } from "react";
import Context from "../contexts/context";

function Theme() {
    const {setTheme} = useContext(Context)


    function change(e) {
        setTheme((prev)=>{
            const theme = prev !== 'Light' ? 'Light' : 'Dark'
            localStorage.setItem('theme', theme)
            console.log(theme);
            
            return theme
        })
        
    }
    const {theme} = useContext(Context)
const val = theme === 'Dark' ? '#DBE1FF' :'#747779'
    const clr = theme === 'Dark' ? 'black' : 'white'
    const bg = theme === 'Dark' ? '#262728' : 'white'
    const bgClr = theme === 'Dark' ? 'white' : 'black'

    return (
        <>
        <header>
            <div className="nav" style={{backgroundColor: val , color: clr} }>
                <div className="home" style={{color: clr}}>HOME</div>
                <div className="service" style={{color: clr} }>SERVICES</div>
                <div className="about" style={{color: clr} }>ABOUT</div>
                <div className="contact" style={{color: clr} }>CONTACT</div>
                <div className="btn">
                     <button
                     style={{backgroundColor: bg , color: bgClr}}
                     className="chng"
                      onClick={(e)=>change(e)}

                     >{theme}</button>
                </div>
            </div>
        </header>


        </>


    )


}


export default Theme