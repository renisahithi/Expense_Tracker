import React from "react";
function Items(){
    return(
        <div className="flex flex-row  justify-between  gap-5 p-1">
        items
        <div>
        <button className="border focus:border-red-300 ">➕ </button>
        <button>🗑️</button>
        </div>
        </div>
    )
}
export default Items;