// const heading=React.createElement("h1",{id:"heading"},"hello world from react");
const root=ReactDOM.createRoot(document.getElementById("root"));
// root.render(heading);


const parentelement=React.createElement("div",
    {id:"parent"},
    [React.createElement("div",{id:"child1"},
    [React.createElement("h1",{id:"heading"},"hello structure"),React.createElement("h2",{id:"heading"},"i am heading2")]
),React.createElement("div",{id:"child2"},[React.createElement("h1",{},"hello i am from child2"),React.createElement("h1",{},"hello2 i am from child2")])]
    )

root.render(parentelement);
/*<div id=parent>
<div id=child>
<h1>i am hero</h1>
</div>
</div>

*/