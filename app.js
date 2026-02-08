import image1 from "./images/1image.jpg";
import image2 from "./images/2image.jpg";
import image3 from "./images/3image.jpg";

function App() {
  const images = [
    {
      id: 1,
      title: "image 1",
      description: "orange",
      src: image1,
    },
    {
      id: 2,
      title: "image 2",
      description: "kiwi",
      src: image2,
    },
    {
      id: 3,
      title: "image 3",
      description: "apple",
      src: image3,
    },
  ];

  return (
    <div style={{ textAlign: "center" }}>
      <h1>my fruits</h1>

      <div style={{ display: "flex", justifyContent: "center", gap: "20px" }}>
        {images.map((img) => (
          <div key={img.id}>
            <img src={img.src} alt={img.title} width="200" />
            <h3>{img.title}</h3>
            <p>{img.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
