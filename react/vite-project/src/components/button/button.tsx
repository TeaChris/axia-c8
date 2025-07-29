import React from 'react'

const Button = ({ children, className }) => {
  return <button className={className}>{children}</button>
}

const SubButton = () => {
  return <Button className="toggle__button">View post</Button>
}

const CancelButton = () => {
  return <Button className="toggle__button__2">feed settings</Button>
}

const Avatar = (props) => {
  return <img src={props.src} alt={props.alt} className="avatar" />
}

const SubAvatar = () => {
  return (
    <div>
      <Avatar src="https://picsum.photos/200/300" alt="Random Image" />
    </div>
  )
}

export { SubButton, CancelButton, Button, SubAvatar, Avatar }
