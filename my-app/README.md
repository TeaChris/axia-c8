<!-- The Context API is a powerful feature in React that enables you to share data between components without passing props down manually.

What is Context API?
The Context API provides a way to share data between components without passing props down manually. It allows you to create a centralized store of data that can be accessed by any component in the application.

Key Components:
1. Context: The context is the centralized store of data that can be accessed by any component.
2. Provider: The provider is a component that wraps around the app and provides the context to its child components.
3. Consumer: The consumer is a component that uses the context. -->

<!-- prop drilling -->

<!-- const Parent=({name, email})=>{
return (
<div>
<Sidebar name={name} email={email}/>
</div>
)
}

const Sidebar=({name, email})=>{
return (
<div>
<SubSidebar name={name} email={email}>
</div>
)
}
 -->

 <!-- context api -->
