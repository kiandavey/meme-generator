import React, { useState, useEffect } from 'react'

export default function Main() {

    const [memeInfo, setMemeInfo] = React.useState({
        topText: `One does not simply`,
        bottomText: `Walk into Mordor`,
        imageUrl: `http://i.imgflip.com/1bij.jpg`
    })

    const [allMemes, setAllMemes] = useState([])

    useEffect(() => {
        fetch('https://api.imgflip.com/get_memes')
            .then(res => res.json())
            .then(data => setAllMemes(data.data.memes))
    }, [])

    function getMemeImage() {
        const randomNum = Math.floor(
            Math.random() * allMemes.length
        )

        const url = allMemes[randomNum].url

        setMemeInfo(prev => ({
            ...prev,
            imageUrl: url
        }))
    }

    function handleChange(e){
        const {value, name} = e.currentTarget

        setMemeInfo(prevMemeInfo => ({
            ...prevMemeInfo, 
            [name]: value
        }))
    }

    return (
        <main>
            <div className="form">
                <label>Top Text
                    <input
                        type="text"
                        placeholder="One does not simply"
                        name="topText"
                        onChange={handleChange}
                        value={memeInfo.topText}
                    />
                </label>

                <label>Bottom Text
                    <input
                        type="text"
                        placeholder="Walk into Mordor"
                        name="bottomText"
                        onChange={handleChange}
                        value={memeInfo.bottomText}
                    />
                </label>
                <button onClick={getMemeImage}>Get a new meme image 🖼</button>
            </div>
            <div className="meme">
                <img src={memeInfo.imageUrl} />
                <span className="top">{memeInfo.topText}</span>
                <span className="bottom">{memeInfo.bottomText}</span>
            </div>
        </main>
    )
}