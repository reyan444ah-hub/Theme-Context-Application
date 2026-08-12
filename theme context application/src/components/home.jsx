import React, { useContext } from "react";
import Context from "../contexts/context";
import image from "../assests/image.jpg"

function Home() {
    const {theme} = useContext(Context)
    const val = theme === 'Dark' ? '#d2d7f8' :'gray'
    const clr = theme === "Dark" ? 'black' : 'white'
    
    
    return(
        <>
        <section>
            <div className="main" style={{backgroundColor: val}} >
                <div className="main-content" style={{backgroundColor: val ,color: clr} }>
                    <h1>We Build Scabale <br />Software Products</h1>
                    <p>we build every software for any product,</p>
                    <button className="get">Get Started</button>
                    <button className="demo">Get Demo</button>

                </div>
                <div className="main-pic">
                   <img src={image} alt="pic" />
                    
                </div>



            </div>
        </section>
        
        </>

    )
    
}

export default Home