console.log("Iniciando")

const URL_API = "https://fakestoreapi.com"
const args = process.argv.slice(2)

// console.log(args)

function verificar_argumentos(args) {
    // const args_validos = ["GET", "POST", "DELETE", "PUT"]

    if (args[0] == "GET" && (args[1] == "products" || args[1].includes("products/"))) {
        return true
    }

    if (args[0] == "POST" && args[1] == "products" && args.length == 5) {
        return true
    }

    if (args[0] == "DELETE" && args[1].includes("products/")) {
        return true
    }

    return false
}

async function peticionGET(url) {
    try {
        const response = await fetch(url, {
            method: "GET"
        })
        if (response.status !== 200){
            throw new Error("Fallo la solicitud")
            return
        }
        const data = await response.json()
        console.log(data)

    } catch(error) {
        console.log(error)
        return
    }
}

async function peticionPOST(url, nombre, precio, categoria) {
    try {
        const response = await fetch(url, {
            method: "POST",
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(
                {
                    title: nombre,
                    price: precio,
                    category: categoria
                }
            )
        })
        if (response.status !== 201){
            throw new Error("Fallo la solicitud")
            return
        }
        const data = await response.json()
        console.log(data)

    } catch(error) {
        console.log(error)
        return
    }
}

async function peticionDELETE(url) {
    try {
        const response = await fetch(url, {
            method: "DELETE"
        })
        if (response.status !== 200){
            throw new Error("Fallo la solicitud")
            return
        }
        const data = await response.json()
        console.log(data)

    } catch(error) {
        console.log(error)
        return
    }
}

function productos(args) {
    switch(args[0]) {
        case "GET":
            peticionGET(`${URL_API}/${args[1]}`)
            break;
        case "POST":
            peticionPOST(`${URL_API}/${args[1]}`, args[2], args[3], args[4])
            break;
        case "DELETE":
            peticionDELETE(`${URL_API}/${args[1]}`)
            break;        
    }
}

if(verificar_argumentos(args)) {
    productos(args)
} else {
    console.log("Argumentos Invalidos")
}