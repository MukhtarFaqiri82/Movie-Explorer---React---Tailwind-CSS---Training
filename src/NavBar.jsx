import { Link } from "react-router";
import { IoSearchSharp } from "react-icons/io5";
import { RiMovie2Fill } from "react-icons/ri";

function NavBar({search , setSearch}) {
  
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
                <Link to={'/'} className="hover:bg-slate-200 p-4 rounded-xl hover:text-black">Home</Link>
                <Link to={'/movie'} className="hover:bg-slate-200 p-4 rounded-xl hover:text-black">Movies</Link>
            </div>
            <div className="w-3/10 flex justify-end ">
                <div className="bg-[#ffffff7a] rounded flex flex-row justify-center items-center h-8 p-1 ">
                    <IoSearchSharp size={20} />
                    <input type="text" placeholder="MovieName..." value={search} className="outline-none text-start p-1 font-bold text-black"
                        onChange={(event) => {
                        setSearch(event.target.value)
                        }}      
                    />
                </div>
            </div>
        </div>  
    )
}

export default NavBar       