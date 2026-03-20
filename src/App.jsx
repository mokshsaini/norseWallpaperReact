import './App.css'

function App() {
  const characters = [
    {name: "Odin", value: "odin", img: "/odin.png"},
    {name: "Thor", value: "thor", img: "/thor.png"},
    {name: "Fenrir", value: "fenrir", img: "/fenrir.png"},
    {name: "Jormungandr", value: "jormungandr", img: "/jormungandr.png"}
  ]

  const wallpaperHandler = (img)=>{
    document.body.style.backgroundImage = `url(${img})`;
    document.body.style.backgroundPosition = 'center';
    document.body.style.backgroundSize = 'cover';
    document.body.style.backgroundRepeat = 'no-repeat';
    document.body.style.backgroundAttachment = 'fixed';
  }

  return (
    <>
      {
        characters.map(character => (
          <button
            key={character.name}
            className='wallpapers'
            type='button'
            value={character.value}
            style={{backgroundImage: `url(${character.img})`}}
            onClick={() => wallpaperHandler(character.img)}
          >
          {character.name}
          </button>
        
        ))
      }
    </>
  )
}

export default App
