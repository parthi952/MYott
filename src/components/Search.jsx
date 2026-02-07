import Reac from "react";

export const SearchQuery = ({S1,S2}) =>{
    return(
        <div className="search">
            <div className="flex border rounded-xl  border-2 border-white-100  mt-10">
                <img src="/searchicon.svg" className="size-10" />
                <input type="text"
                placeholder="Search through your fav movie"
                value={S1}
                onChange={(event)=>S2(event.target.value)}
               className="outline-none w-70 ml-5 "
               />
            </div>

        </div>
    )
}