import React, { useState } from "react";
import ReactDOM from "react-dom/client";

const root = ReactDOM.createRoot(document.getElementById("root"));

function Make(){

    let [count,setCount] = useState(13);

    function inc(){

        setCount(count+1);
    }

    function dec(){

        setCount(count-1);

    }

    return( // lol curly brackets lgaao toh rone lgta hai sala return ke baad ... lol it def makes sense in c++.. also

            <div >
                <div id = "box">
                    <h1 id="res"> INCREASE COUNTER {count} </h1>
                </div>

                <div id="butt"> 

                    <div>

                        <button onClick={inc}> INCREASE COUNTER {count} </button>

                    </div>

                    <div>

                        <button onClick={dec}> DECREASE COUNTER {count} </button>

                    </div>
                
                </div>
            </div>
        
    )
}

root.render(<Make/>);