import React from "react";

class ButtonCls extends React.Component{
    constructor(props){
        super(props);
    }

    render(){
        return(
            <button>{this.props.label}</button>
        )
    }
}

function Button(props){
    return <button onClick={props.click}>{props.label}</button>
}

export default Button