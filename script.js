// const heading = React.createElement("h1", {
//     id : "heading"
// }, "Hello World !");

// const root = ReactDOM.createRoot(document.getElementById("root"));
// root.render(heading);


const parent = React.createElement("div", { id: "parent" },
                React.createElement("div", { id: "child" },
                    [React.createElement("h1", {}, "Hello World !"),
                     React.createElement("h2", {}, "i am another h2 tag!")]));
 
const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(parent);