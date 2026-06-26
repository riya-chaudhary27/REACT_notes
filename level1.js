// let h1 = document.createElement("h1")
// h1.innerHTML= "Riya Kundu"

// document.getElementById("root").appendChild(h1)

let h1 = React.createElement("h1", null, "Riya kundu")

//creating a parent - reactDOM (used to show it on browser)
ReactDOM.createRoot(document.getElementById("root")).render(h1)

