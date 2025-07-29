import { SubAvatar } from '../button/button'
import './card.css'

// interface Props {
//   name: string;
//   color?: string;
// }

const Card = ({ name, color, textColor }) => {
  return (
    <div className="card" style={{ backgroundColor: color, color: textColor }}>
      <div className="container">
        <SubAvatar />

        <h5>{name}</h5>
      </div>
    </div>
  )
}

export default Card
