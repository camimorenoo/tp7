
document.addEventListener('DOMContentLoaded', function () {

    const btnBuscar  = document.getElementById('btnBuscar');
    const inputBusca = document.getElementById('busqueda');
    const resultado  = document.getElementById('resultado');
    inputBusca.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') buscar();
    });

    btnBuscar.addEventListener('click', buscar);
    function buscar() {
        const valor = inputBusca.value.trim();

        if (valor === '') {
            mostrarMensaje('📝', 'Campo vacío', 'Por favor, ingresá un nombre o un ID.');
            return;
        }

        const url = isNaN(valor)
            ? `https://rickandmortyapi.com/api/character/?name=${valor}`
            : `https://rickandmortyapi.com/api/character/${valor}`;

        mostrarCargando();

        fetch(url)
            .then(function (response) {
                if (!response.ok) throw new Error('No encontrado');
                return response.json();
            })
            .then(function (data) {
                const personaje = data.results ? data.results[0] : data;
                mostrarCard(personaje);
            })
            .catch(function () {
                mostrarMensaje('🔍', 'Personaje no encontrado', 'Probá con otro nombre o ID.');
            });
    }

    function mostrarCard(p) {
        const estadoClase = {
            'Alive':   'alive',
            'Dead':    'dead',
            'unknown': 'unknown'
        }[p.status] || 'unknown';

        resultado.innerHTML = `
            <div class="col-auto">
                <div class="personaje-card ${estadoClase}">
                    <img
                        src="${p.image}"
                        alt="Imagen de ${p.name}"
                        class="card-img-personaje"
                    >
                    <div class="card-body-rm">
                        <h2 class="card-nombre">${p.name}</h2>

                        <span class="badge-estado badge-${estadoClase} mb-3">
                            ${p.status}
                        </span>

                        <div class="info-row">
                            <div class="info-label">Especie</div>
                            <div class="info-value">${p.species}</div>
                        </div>

                        <div class="info-row">
                            <div class="info-label">Última ubicación</div>
                            <div class="info-value">${p.location.name}</div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    function mostrarMensaje(icono, texto, sub) {
        resultado.innerHTML = `
            <div class="col-12">
                <div class="msg-box">
                    <span class="msg-icon">${icono}</span>
                    <span class="msg-texto">${texto}</span>
                    <span class="msg-sub">${sub}</span>
                </div>
            </div>
        `;
    }

    function mostrarCargando() {
        resultado.innerHTML = `
            <div class="col-12 text-center py-4">
                <div class="spinner-border" style="color: var(--rm-green);" role="status">
                    <span class="visually-hidden">Cargando...</span>
                </div>
            </div>
        `;
    }

});