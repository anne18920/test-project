import React from "react";

function Scroll(props) {
    return (
        <div style={{overflowY: 'scroll', border: '5px solid black', width:'100%'}}>
            {props.children}
        </div>
    )
}

export default Scroll;