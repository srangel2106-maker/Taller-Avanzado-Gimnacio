const athletesData = [ 
    { id: 1, user: "jUAn pErez", status: "inactive", points: 45 },
    { id: 2, user: "mArIa gArCiA", status: "active", points: 88 },
    { id: 3, user: "cArLoS rOdrIguEz", status: "inactive", points: 12 },
    { id: 4, user: "lUciA fErNAnDeZ", status: "active", points: 95 },
    { id: 5, user: "pAbLo mArTiN", status: "inactive", points: 30 }
];

function getAthletes() {
    return new Promise(function(resolver, rechazar) {
        setTimeout(function() {
            resolver(athletesData);
        }, 1200);
    });
}

function comprar(id) {
    for (let i = 0; i < athletesData.length; i++) {
        if (athletesData[i].id === id) {
            athletesData[i].status = "active";
            
            let tarjeta = document.getElementById("atleta-" + id);
            tarjeta.classList.add("comprado");
            
            let estadoSpan = tarjeta.querySelector(".estado");
            estadoSpan.textContent = "active";
            
            let boton = tarjeta.querySelector(".btn-comprar");
            boton.disabled = true;
            boton.textContent = "Comprado";
            
            break;
        }
    }
}

async function loadDashboard() {
    let contenedor = document.getElementById("athletes-container");
    let mensajeDiv = document.getElementById("mensaje");
    
    mensajeDiv.innerHTML = '<div class="mensaje">Cargando atletas...</div>';
    
    try {
        let atletas = await getAthletes();
        
        mensajeDiv.innerHTML = '<div class="mensaje">Atletas cargados</div>';
        
        let tarjetas = atletas.map(function(atleta) {
            let nombreMayusculas = atleta.user.toUpperCase();
            
            let nivel = "";
            if (atleta.points > 50) {
                nivel = "ELITE";
            } else {
                nivel = "AMATEUR";
            }
            
            let claseComprado = "";
            let botonDeshabilitado = "";
            let textoBoton = "Comprar";
            
            if (atleta.status === "active") {
                claseComprado = "comprado";
                botonDeshabilitado = "disabled";
                textoBoton = "Comprado";
            }
            
            let tarjetaHTML = '<div class="tarjeta ' + claseComprado + '" id="atleta-' + atleta.id + '">' +
                '<h3>' + nombreMayusculas + '</h3>' +
                '<p><strong>ID:</strong> ' + atleta.id + '</p>' +
                '<p><strong>Puntos:</strong> ' + atleta.points + '</p>' +
                '<p><strong>Nivel:</strong> ' + nivel + '</p>' +
                '<p><strong>Estado:</strong> <span class="estado">' + atleta.status + '</span></p>' +
                '<button class="btn-comprar" onclick="comprar(' + atleta.id + ')" ' + botonDeshabilitado + '>' + textoBoton + '</button>' +
                '</div>';
            
            return tarjetaHTML;
        });
        
        tarjetas.forEach(function(tarjeta) {
            contenedor.innerHTML = contenedor.innerHTML + tarjeta;
        });
        
    } catch (error) {
        mensajeDiv.innerHTML = '<div class="mensaje">Error al cargar</div>';
    }
}

window.onload = function() {
    loadDashboard();
};