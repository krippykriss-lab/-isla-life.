/* ISLA LIFE - MAPA INTERACTIVO DE CUBA */

(function () {
    const boton = document.createElement("button");

    boton.textContent = "🇨🇺 EXPLORAR CUBA";
    boton.style.cssText = `
        position:fixed;
        bottom:25px;
        right:20px;
        z-index:9998;
        padding:15px 22px;
        border:0;
        border-radius:30px;
        background:#087f5b;
        color:white;
        font-size:15px;
        font-weight:bold;
        cursor:pointer;
        box-shadow:0 4px 15px #0005;
    `;

    document.body.appendChild(boton);

    const pantalla = document.createElement("div");

    pantalla.style.cssText = `
        display:none;
        position:fixed;
        inset:0;
        z-index:9999;
        background:#071b2b;
    `;

    pantalla.innerHTML = `
        <button id="cerrarMapa" style="
            position:absolute;top:15px;right:15px;
            z-index:10000;padding:12px 18px;
            border:0;border-radius:20px;
            background:#fff;color:#111;font-weight:bold;">
            ✕ Cerrar
        </button>
        <div id="mapaCuba" style="width:100%;height:100%;"></div>
    `;

    document.body.appendChild(pantalla);

    const estilo = document.createElement("link");
    estilo.rel = "stylesheet";
    estilo.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
    document.head.appendChild(estilo);

    const script = document.createElement("script");
    script.src = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";

    let mapaCreado = false;

    boton.onclick = function () {
        pantalla.style.display = "block";

        if (mapaCreado) {
            setTimeout(() => mapa.invalidateSize(), 200);
            return;
        }

        if (!window.L) {
            alert("Cargando el mapa. Inténtalo nuevamente en unos segundos.");
            return;
        }

        mapaCreado = true;

        window.mapa = L.map("mapaCuba").setView([21.7, -79.5], 6);

        L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
            attribution: "© OpenStreetMap"
        }).addTo(mapa);

        fetch("https://raw.githubusercontent.com/yudivian/cuba-geojsons/master/geojson_by_region_division/by_provinces/cuba.geojson")
            .then(res => {
                if (!res.ok) throw new Error("No se pudo cargar Cuba");
                return res.json();
            })
            .then(datos => {
                const provincias = L.geoJSON(datos, {
                    style: {
                        color: "#f4d35e",
                        weight: 2,
                        fillColor: "#168aad",
                        fillOpacity: 0.45
                    },
                    onEachFeature: function (feature, layer) {
                        const p = feature.properties || {};
                        const nombre =
                            p.name || p.NAME || p.nom ||
                            p.province || p.provincia || "Provincia";

                        layer.bindPopup(
                            "<h3>" + nombre + "</h3><p>ISLA LIFE 🇨🇺</p>"
                        );

                        layer.on("mouseover", function () {
                            layer.setStyle({
                                fillColor: "#52b788",
                                fillOpacity: 0.75
                            });
                        });

                        layer.on("mouseout", function () {
                            layer.setStyle({
                                fillColor: "#168aad",
                                fillOpacity: 0.45
                            });
                        });
                    }
                }).addTo(mapa);

                mapa.fitBounds(provincias.getBounds());
            })
            .catch(error => {
                console.error(error);
                alert("No se pudo cargar el mapa. Comprueba tu conexión.");
                mapaCreado = false;
            });
    };

    pantalla.querySelector("#cerrarMapa").onclick = function () {
        pantalla.style.display = "none";
    };

    document.head.appendChild(script);
})();
