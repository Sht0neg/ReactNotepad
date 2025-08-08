import React from "react";

class TextBox extends React.Component{
    constructor(){
        super();
        this.refTextarea = React.createRef()
    }

    saveNote = () => {
        const value = this.refTextarea.current.value
        console.log(value)
    }

    render(){
        return (
            <div className="text-box">
                <h3>Напиши заметку</h3>
                <textarea ref={this.refTextarea}></textarea>
                <button onClick={this.saveNote}>Сохранить</button>
            </div>
        )
    }
}

export default TextBox