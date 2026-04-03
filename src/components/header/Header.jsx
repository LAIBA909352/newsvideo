import Nav from "./Nav";

const onChangeHandler = (event) => {
    // console.log("I was Changed ");
    console.log(event.target.value);
}
export default function Header (){
    return (
    <>
    <header >
        <div className="logo"
        onClick={()=> console.log("Logo clicked")}
        onPointerEnter={(e)=>console.log("Pointer")}
        >Awesome News</div>
        <input onChange={onChangeHandler}
        onFocus={e => console.log("Focus")}
        onBlur={e => console.log("Blur")}/>
     <Nav/>
    </header>
       </>)
}