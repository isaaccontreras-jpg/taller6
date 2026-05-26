var todosLosPersonajes = []
var rutaPersonaje = 'HTML/personaje.html'
var rutaPlaneta = 'HTML/planeta.html'

function consumirAPI() {

    var paginas = []
    var totalPaginas = 6

    for (var i = 1; i <= totalPaginas; i++) {
        paginas.push(fetch('https://dragonball-api.com/api/characters?page=' + i + '&limit=10').then(function(r) { return r.json() }))
    }

    Promise.all(paginas)
    .then(function(resultados) {

        for (var i = 0; i < resultados.length; i++) {
            var items = resultados[i].items
            for (var j = 0; j < items.length; j++) {
                todosLosPersonajes.push(items[j])
            }
        }

        poblarRazas()
        poblarPersonajes(todosLosPersonajes)

    })

}

function poblarRazas() {

    var select = document.getElementById('selectRaza')
    var razasVistas = []

    for (var i = 0; i < todosLosPersonajes.length; i++) {
        var raza = todosLosPersonajes[i].race
        if (raza && razasVistas.indexOf(raza) === -1) {
            razasVistas.push(raza)
            var opcion = crearElementoTexto('option', raza)
            opcion.value = raza
            adicionarElementoAContenedor(opcion, select)
        }
    }

}

function poblarPersonajes(personajes) {

    var divPadre = document.getElementById('divPadre')
    divPadre.innerHTML = ''

    for (var i = 0; i < personajes.length; i++) {

        var personaje = personajes[i]

        var divHijo = crearElemento('div')
        divHijo.classList.add('personaje')

        var imagen = crearElementoImagen(personaje.image, personaje.name)

        var infoDiv = crearElemento('div')
        infoDiv.classList.add('infoPersonaje')

        var nombre = crearElementoTexto('p', personaje.name)
        nombre.classList.add('nombre')

        var raza = crearElementoTexto('p', 'Raza: ' + personaje.race)
        var genero = crearElementoTexto('p', 'Género: ' + personaje.gender)
        var ki = crearElementoTexto('p', 'Base Ki: ' + personaje.ki)
        var maxKi = crearElementoTexto('p', 'Total Ki: ' + personaje.maxKi)

        var link = crearElementoLink(rutaPersonaje + '?id=' + personaje.id, 'Ver detalle')

        adicionarElementoAContenedor(nombre, infoDiv)
        adicionarElementoAContenedor(raza, infoDiv)
        adicionarElementoAContenedor(genero, infoDiv)
        adicionarElementoAContenedor(ki, infoDiv)
        adicionarElementoAContenedor(maxKi, infoDiv)
        adicionarElementoAContenedor(link, infoDiv)

        adicionarElementoAContenedor(imagen, divHijo)
        adicionarElementoAContenedor(infoDiv, divHijo)
        adicionarElementoAContenedor(divHijo, divPadre)

    }

}

function filtrarPersonajes() {

    var textoBuscar = document.getElementById('inputBuscar').value.toLowerCase()
    var razaSeleccionada = document.getElementById('selectRaza').value

    var filtrados = []

    for (var i = 0; i < todosLosPersonajes.length; i++) {
        var p = todosLosPersonajes[i]
        var coincideNombre = p.name.toLowerCase().indexOf(textoBuscar) !== -1
        var coincideRaza = razaSeleccionada === '' || p.race === razaSeleccionada
        if (coincideNombre && coincideRaza) {
            filtrados.push(p)
        }
    }

    poblarPersonajes(filtrados)

}

function consumirAPIPersonaje(id) {

    var url = 'https://dragonball-api.com/api/characters/' + id

    fetch(url)
    .then(function(respuesta) { return respuesta.json() })
    .then(function(personaje) { mostrarDetallePersonaje(personaje) })

}

function mostrarDetallePersonaje(personaje) {

    var divDetalle = document.getElementById('divDetalle')

    var tarjeta = crearElemento('div')
    tarjeta.classList.add('tarjetaDetalle')

    var imagen = crearElementoImagen(personaje.image, personaje.name)

    var infoCol = crearElemento('div')
    infoCol.classList.add('infoDetalle')

    var nombre = crearElementoTexto('p', personaje.name)
    nombre.classList.add('nombreDetalle')

    var subtitulo = crearElementoTexto('p', personaje.race + ' - ' + personaje.gender + ' - ' + personaje.affiliation)
    subtitulo.classList.add('subtitulo')

    var cajaBaseKi = crearElemento('div')
    cajaBaseKi.classList.add('cajaStat')
    var labelBaseKi = crearElementoTexto('p', 'Base Ki')
    labelBaseKi.classList.add('labelStat')
    var valorBaseKi = crearElementoTexto('p', personaje.ki)
    valorBaseKi.classList.add('valorStat')
    adicionarElementoAContenedor(labelBaseKi, cajaBaseKi)
    adicionarElementoAContenedor(valorBaseKi, cajaBaseKi)

    var cajaMaxKi = crearElemento('div')
    cajaMaxKi.classList.add('cajaStat')
    var labelMaxKi = crearElementoTexto('p', 'Max Ki')
    labelMaxKi.classList.add('labelStat')
    var valorMaxKi = crearElementoTexto('p', personaje.maxKi)
    valorMaxKi.classList.add('valorStat')
    adicionarElementoAContenedor(labelMaxKi, cajaMaxKi)
    adicionarElementoAContenedor(valorMaxKi, cajaMaxKi)

    var cajaID = crearElemento('div')
    cajaID.classList.add('cajaStat')
    var labelID = crearElementoTexto('p', 'ID')
    labelID.classList.add('labelStat')
    var valorID = crearElementoTexto('p', String(personaje.id))
    valorID.classList.add('valorStat')
    adicionarElementoAContenedor(labelID, cajaID)
    adicionarElementoAContenedor(valorID, cajaID)

    var descripcion = crearElementoTexto('p', personaje.description)

    adicionarElementoAContenedor(nombre, infoCol)
    adicionarElementoAContenedor(subtitulo, infoCol)
    adicionarElementoAContenedor(cajaBaseKi, infoCol)
    adicionarElementoAContenedor(cajaMaxKi, infoCol)
    adicionarElementoAContenedor(cajaID, infoCol)
    adicionarElementoAContenedor(descripcion, infoCol)

    if (personaje.originPlanet) {
        var linkPlaneta = crearElementoLink(rutaPlaneta + '?id=' + personaje.originPlanet.id, 'Ver planeta: ' + personaje.originPlanet.name)
        adicionarElementoAContenedor(linkPlaneta, infoCol)
    }

    adicionarElementoAContenedor(imagen, tarjeta)
    adicionarElementoAContenedor(infoCol, tarjeta)
    adicionarElementoAContenedor(tarjeta, divDetalle)

    if (personaje.transformations && personaje.transformations.length > 0) {
        mostrarTransformaciones(personaje.transformations)
    }

}

function mostrarTransformaciones(transformaciones) {

    var divTransformaciones = document.getElementById('divTransformaciones')

    var titulo = crearElementoTexto('h2', 'Transformaciones')
    titulo.classList.add('tituloSeccion')
    adicionarElementoAContenedor(titulo, divTransformaciones)

    var grid = crearElemento('div')
    grid.classList.add('gridTransformaciones')

    for (var i = 0; i < transformaciones.length; i++) {

        var t = transformaciones[i]

        var divT = crearElemento('div')
        divT.classList.add('transformacion')

        var img = crearElementoImagen(t.image, t.name)
        var nombre = crearElementoTexto('p', t.name)
        var ki = crearElementoTexto('small', 'Ki: ' + t.ki)

        adicionarElementoAContenedor(img, divT)
        adicionarElementoAContenedor(nombre, divT)
        adicionarElementoAContenedor(ki, divT)
        adicionarElementoAContenedor(divT, grid)

    }

    adicionarElementoAContenedor(grid, divTransformaciones)

}

function consumirAPIPlaneta(id) {

    var url = 'https://dragonball-api.com/api/planets/' + id

    fetch(url)
    .then(function(respuesta) { return respuesta.json() })
    .then(function(planeta) { mostrarDetallePlaneta(planeta) })

}

function mostrarDetallePlaneta(planeta) {

    var divPlaneta = document.getElementById('divPlaneta')

    var tarjeta = crearElemento('div')
    tarjeta.classList.add('tarjetaPlaneta')

    var imagen = crearElementoImagen(planeta.image, planeta.name)

    var infoCol = crearElemento('div')
    infoCol.classList.add('infoPlaneta')

    var nombre = crearElementoTexto('p', planeta.name)
    nombre.classList.add('nombrePlaneta')

    var estado = crearElementoTexto('p', planeta.isDestroyed ? 'Planeta destruido' : 'Planeta activo')
    estado.classList.add(planeta.isDestroyed ? 'destruido' : 'activo')

    var descripcion = crearElementoTexto('p', planeta.description)

    adicionarElementoAContenedor(nombre, infoCol)
    adicionarElementoAContenedor(estado, infoCol)
    adicionarElementoAContenedor(descripcion, infoCol)

    adicionarElementoAContenedor(imagen, tarjeta)
    adicionarElementoAContenedor(infoCol, tarjeta)
    adicionarElementoAContenedor(tarjeta, divPlaneta)

    if (planeta.characters && planeta.characters.length > 0) {
        mostrarPersonajesPlaneta(planeta.characters)
    }

}

function mostrarPersonajesPlaneta(personajes) {

    var divPersonajesPlaneta = document.getElementById('divPersonajesPlaneta')

    var titulo = crearElementoTexto('h2', 'Personajes del planeta')
    titulo.classList.add('tituloSeccion')
    adicionarElementoAContenedor(titulo, divPersonajesPlaneta)

    var grid = crearElemento('div')
    grid.classList.add('gridContainer')

    for (var i = 0; i < personajes.length; i++) {

        var p = personajes[i]

        var divHijo = crearElemento('div')
        divHijo.classList.add('personaje')

        var imagen = crearElementoImagen(p.image, p.name)

        var infoDiv = crearElemento('div')
        infoDiv.classList.add('infoPersonaje')

        var nombre = crearElementoTexto('p', p.name)
        nombre.classList.add('nombre')
        var raza = crearElementoTexto('p', 'Raza: ' + p.race)
        var ki = crearElementoTexto('p', 'Ki: ' + p.ki)
        var link = crearElementoLink(rutaPersonaje + '?id=' + p.id, 'Ver detalle')

        adicionarElementoAContenedor(nombre, infoDiv)
        adicionarElementoAContenedor(raza, infoDiv)
        adicionarElementoAContenedor(ki, infoDiv)
        adicionarElementoAContenedor(link, infoDiv)

        adicionarElementoAContenedor(imagen, divHijo)
        adicionarElementoAContenedor(infoDiv, divHijo)
        adicionarElementoAContenedor(divHijo, grid)

    }

    adicionarElementoAContenedor(grid, divPersonajesPlaneta)

}
