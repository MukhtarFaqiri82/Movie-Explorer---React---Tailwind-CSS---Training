import Button from "./Button"
import { IoSearchSharp } from "react-icons/io5";
import { RiMovie2Fill } from "react-icons/ri";
import { useState } from "react";


function NavBar() {
    const [show, setShow] = useState('flex')
    const [notShow, setNotShow] = useState('hidden')

    const [button] = useState({
        home: "Home",
        movie: 'Movie',
        serie: "Serie",
        animation: "Animation"
    })
    return (
        <div className="w-10/10 h-2/10 flex flex-row justify-between items-center p-2 gap-1">
            <span className="flex flex-row justify-center items-center p-3 ">
                <h1 className="font-bold text-3xl">M</h1>
                <RiMovie2Fill size={20} color="red" style={{ marginTop: "10px" }} />
                <h1 className="font-bold text-3xl">vieT</h1>
                <RiMovie2Fill size={20} color="red" style={{ marginTop: "10px" }} />
                <h1 className="font-bold text-3xl">p</h1>
            </span>
            <div className="flex flex-row gap-2 justify-center items-center w-7/10">
                <Button name={button.home} show={show} setNotShow={setNotShow} notShow={notShow} setShow={setShow} />
                <Button name={button.movie} show={show} setNotShow={setNotShow} notShow={notShow} setShow={setShow} />
                <Button name={button.serie} show={show} setNotShow={setNotShow} notShow={notShow} setShow={setShow} />
                <Button name={button.animation} show={show} setNotShow={setNotShow} notShow={notShow} setShow={setShow} />
            </div>
            <div className="w-3/10 flex justify-end ">
                <div className="bg-[#ffffff7a] rounded flex flex-row justify-center items-center h-8 p-1 ">
                    <IoSearchSharp size={20} />
                    <input type="text" name="" placeholder="MovieName..." className="outline-none text-start p-1 font-bold text-black" />
                </div>
            </div>
        </div>
    )
}

export default NavBar