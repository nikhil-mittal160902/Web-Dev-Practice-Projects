function ColorBtn(props) {

    function changeColor() {
        document.body.style.backgroundColor = props.btnColor;
    }

    return (
        <button style={{backgroundColor: props.btnColor}} onClick={changeColor} class="colorBtn">{props.btnColor}</button>
    )
}

export default ColorBtn;