import { useState, useEffect, useRef } from "react";
export function Tamagotchi() {
    const [hunger, setHunger] = useState(50);
    const [happiness, setHappiness] = useState(70);
    const [health, setHealth] = useState(60);
    const [video, setVideo] = useState(null);
    const [showVideo, setShowVideo] = useState(false);
    const [age, setAge] = useState(0);
    const timer = useRef();
    const videoRef = useRef();
    let imageDeath = "../src/assets/muerte.jpg";
    const [vecesAlimentado, setVecesAlimentado] = useState(0);
    const [vecesJugado, setVecesJugado] = useState(0);
    const [vecesDormido, setVecesDormido] = useState(0);
    useEffect(() => {
        timer.current = setInterval(() => {
            if (!isDead()) {
                setHappiness(happiness => happiness - 5);
                setHealth(health => health - 5);
                setHunger(hunger => hunger - 5);
                setAge(age => age + 1);
            } 
        }, 2000);
        return () => clearInterval(timer.current);
    }, []);
    const handleFeed = () => {
        setHunger(prev => Math.min(prev + 10, 100));
        setVecesAlimentado(vecesAlimentado + 1);
        setVideo("../src/assets/comer.mp4");
        setShowVideo(true);
    };

    const handlePlay = () => {
        setHappiness(prev => Math.min(prev + 10, 100));
        setVecesJugado(vecesJugado + 1);
        setVideo("../src/assets/jugar.mp4");
        setShowVideo(true);
    };

    const handleSleep = () => {
        setHealth(prev => Math.min(prev + 10, 100));
        setVecesDormido(vecesDormido + 1);
        setVideo("../src/assets/dormir.mp4");
        setShowVideo(true);
    };

    const handleVideoEnd = () => {
        setShowVideo(false);
        setVideo(null);
    };

    const getLevel = () => {
        const totalStats = hunger + happiness + health;
        if (totalStats >= 240) return "Excelente ⭐⭐⭐";
        if (totalStats >= 180) return "Bueno ⭐⭐";
        if (totalStats >= 120) return "Regular ⭐";
        return "Crítico ⚠️";
    };

    const getStatus = () => {
        if (isDead()) return "Muerto";
        if (hunger < 20 || happiness < 20 || health < 20) return "Crítico";
        if (hunger > 80 && happiness > 80 && health > 80) return "Muy Feliz";
        return "Estable";
    };

    const getAdvice = () => {
        if (isDead()) return "Game Over! Tu Tamagotchi ha muerto.";
        if (hunger < 30) return "Necesita comer urgentemente!";
        if (happiness < 30) return "Necesita jugar para ser feliz!";
        if (health < 30) return "Necesita descansar!";
        return "Tu Tamagotchi está bien cuidado!";
    };

    const colorComida = () => {
        if (hunger >= 80) {
            return "bg-green-500";
        } else if (hunger >= 30) {
            return "bg-yellow-500";
        } else {
            return "bg-red-500";
        }
    };

    const colorFelicidad = () => {
        if (happiness >= 80) {
            return "bg-green-500";
        } else if (happiness >= 30) {
            return "bg-yellow-500";
        } else {
            return "bg-red-500";
        }
    };

    const colorSalud = () => {
        if (health >= 80) {
            return "bg-green-500";
        } else if (health >= 40) {
            return "bg-yellow-500";
        } else {
            return "bg-red-500";
        }
    };

    const isDead = () => {
        return hunger <= 0 || happiness <= 0 || health <= 0;
    };

    return (
        <div className="p-4 bg-gray-100 rounded-lg shadow border-2 border-gray-300 m-5 mt-20 bg-blue-100">
            <h1 className="text-xl font-bold mb-4 text-center">Tamagotchi</h1>
            <div className="flex">
                <div className="w-1/4 space-y-3 bg-blue-50 p-4 rounded-lg" id="1">
                    <h2 className="text-lg font-semibold text-blue-800 mb-3">📋 Información</h2>

                    <div className="space-y-2">
                        <p><span className="ml-4 font-medium">🏷️ Nombre:</span> Nico</p>
                        <p><span className="ml-4 font-medium">🎂 Edad:</span> {age} años</p>
                        <p><span className="ml-4 font-medium">🏆 Nivel:</span> {getLevel()}</p>
                        <p><span className="ml-4 font-medium">💭 Estado:</span> {getStatus()}</p>
                    </div>
                    <h3 className="text-md font-semibold text-blue-800 mt-4 mb-2">📊 Estadísticas</h3>
                    <div className="text-sm space-y-1">
                        <p className="ml-4">🍎 Veces alimentado: {vecesAlimentado}</p>
                        <p className="ml-4">🎮 Veces jugado: {vecesJugado}</p>
                        <p className="ml-4">💤 Veces descansado: {vecesDormido}</p>
                    </div>
                    <h3 className="text-md font-semibold text-blue-800 mt-4 mb-2">🎯 Estado Actual</h3>
                    <div className="text-sm space-y-1">
                        {hunger < 30 && <p className="ml-4 text-red-600">⚠️ Hambriento</p>}
                        {happiness < 30 && <p className="ml-4 text-red-600">⚠️ Triste</p>}
                        {health < 30 && <p className="ml-4 text-red-600">⚠️ Enfermo</p>}
                        {hunger > 80 && happiness > 80 && health > 80 && (
                            <p className="ml-4 text-green-600">✅ Perfecto!</p>
                        )}
                    </div>
                    <h3 className="text-md font-semibold text-blue-800 mt-4 mb-2">💡 Consejo</h3>
                    <p className="ml-4 text-sm p-2 rounded text-gray-700">
                        {getAdvice()}
                    </p>
                </div>
                <div className="w-3/4 flex flex-col">
                    <div className="flex justify-center bg-white" id="2">
                        {isDead() ? (
                            <img src={imageDeath} alt="Tamagotchi Muerto" className="place-content-center h-125" />
                        ) : showVideo ? (
                            <video
                                ref={videoRef}
                                src={video}
                                autoPlay
                                onEnded={handleVideoEnd}
                                className="w-150 h-125"
                            />
                        ) : (
                            <img src="../src/assets/tamagotchi.png" alt="Tamagotchi" className="place-content-center" />
                        )}
                    </div>
                    <div className="mt-4" id="3">
                        <div className="flex items-center">
                            <label className="mr-2 font-medium">Hambre:</label>
                            <div className="flex-1 bg-gray-300 h-4 rounded overflow-hidden">
                                <div className={`${colorComida()} h-full`} style={{ width: `${hunger}%` }} />
                            </div>
                        </div>

                        <div className="flex items-center">
                            <label className="mr-2 font-medium">Felicidad:</label>
                            <div className="flex-1 bg-gray-300 h-4 rounded overflow-hidden">
                                <div className={`${colorFelicidad()} h-full`} style={{ width: `${happiness}%` }} />
                            </div>
                        </div>

                        <div className="flex items-center">
                            <label className="mr-2 font-medium">Salud:</label>
                            <div className="flex-1 bg-gray-300 h-4 rounded overflow-hidden">
                                <div className={`${colorSalud()} h-full`} style={{ width: `${health}%` }} />
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="flex flex-wrap gap-x-1 mt-2 place-content-end">
                <button
                    className={`py-2 text-white rounded transition w-1/4 ${isDead()
                        ? "bg-blue-500 hover:bg-blue-600 opacity-50 cursor-not-allowed"
                        : "bg-blue-500 hover:bg-blue-600"
                        }`}
                    onClick={isDead() ? undefined : handleFeed}
                    disabled={isDead()}
                >
                    Comer
                </button>
                <button
                    className={`py-2 text-white rounded transition w-1/4 ${isDead()
                        ? "bg-green-500 hover:bg-green-600 opacity-50 cursor-not-allowed"
                        : "bg-green-500 hover:bg-green-600"
                        }`}
                    onClick={isDead() ? undefined : handlePlay}
                    disabled={isDead()}
                >
                    Jugar
                </button>
                <button
                    className={`py-2 text-white rounded transition w-1/4 ${isDead()
                        ? "bg-purple-500 hover:bg-purple-600 opacity-50 cursor-not-allowed"
                        : "bg-purple-500 hover:bg-purple-600"
                        }`}
                    onClick={isDead() ? undefined : handleSleep}
                    disabled={isDead()}
                >
                    Dormir
                </button>
            </div>
        </div>
    );
}

export default Tamagotchi;