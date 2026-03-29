type ButtonProps = {
    text: string;
}

const Button = ({text}: ButtonProps) => {
    return (
        <>
            <button className="addButton">{text}</button>
        </>
    )
}

export default Button;