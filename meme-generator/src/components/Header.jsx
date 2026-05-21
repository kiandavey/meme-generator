import memeFace from "../image/meme-face.png"

export default function Header() {
    return (
        <header className="header">
            <img 
                src={memeFace} 
            />
            <h1>Meme Generator</h1>
        </header>
    )
}