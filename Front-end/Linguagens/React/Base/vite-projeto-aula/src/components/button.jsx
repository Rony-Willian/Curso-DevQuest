import './button.css'

// const Button = (props) => {
//     return <button className="btn">{props.label}</button>
// }

class Button extends React.Component {
    render() {
        return <button className="btn" onClick={sayHello}>{this.props.label}</button>
    }
}

Button.defaultProps = {
    label: 'Clique aqui'
}

export default Button