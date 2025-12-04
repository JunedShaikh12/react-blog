// const FruitFunc = (name) => {
//     console.log("This is outer");
//     console.log(name);
// }

import React, { useState } from "react";
function Fruit({name}) {
    console.log(name);
    
    return (
        <div>
            <h2>This is fruit component....</h2>
            <h3>to resolve error</h3>
           {name}
        </div>
    )
}
export default Fruit;