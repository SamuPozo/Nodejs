let personajes = [
    {
        id: 1,
        nombre: "Francisco Franco Bahamonde",
        cargo: "Jefe del Estado",
        periodo: "1939-1975",
        descripcion: "Dictador militar que gobernó España tras la Guerra Civil"
    },
    {
        id: 2,
        nombre: "Luis Carrero Blanco",
        cargo: "Presidente del Gobierno",
        periodo: "1973",
        descripcion: "Almirante y político, asesinado por ETA en la Operación Ogro"
    },
    {
        id: 3,
        nombre: "Ramón Serrano Suñer",
        cargo: "Ministro de Asuntos Exteriores",
        periodo: "1940-1942",
        descripcion: "Cuñado de Franco, conocido como 'el Cuñadísimo', ideólogo falangista"
    },
    {
        id: 4,
        nombre: "José Antonio Primo de Rivera",
        cargo: "Fundador de Falange Española",
        periodo: "1933-1936",
        descripcion: "Fusilado durante la Guerra Civil, posteriormente convertido en mártir del régimen"
    }
];

let nextId = 5;

module.exports = {
    personajes,
    nextId
};