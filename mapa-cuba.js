/* =================================
   ISLA LIFE - MAPA DE CUBA
   Creador: Cristhian Alejandro Vázquez Cano
================================= */

window.ISLALIFE_MAP = {

    country: {
        name: "Cuba",
        code: "CU",
        currency: "CUP"
    },

    provinces: [

        "Pinar del Río",
        "Artemisa",
        "La Habana",
        "Mayabeque",
        "Matanzas",
        "Cienfuegos",
        "Villa Clara",
        "Sancti Spíritus",
        "Ciego de Ávila",
        "Camagüey",
        "Las Tunas",
        "Granma",
        "Holguín",
        "Santiago de Cuba",
        "Guantánamo",
        "Isla de la Juventud"

    ],

    world: {
        openWorld: true,
        freeMovement: true,
        realGeography: true,
        multiplayer: true,
        vehicles: true,
        houses: true,
        businesses: true,
        dynamicWeather: true,
        dayNightCycle: true
    },

    systems: {
        transport: true,
        economy: true,
        inventory: true,
        character: true,
        properties: true,
        jobs: true,
        missions: true,
        social: true
    }

};

console.log("ISLA LIFE: mapa de Cuba preparado.");
