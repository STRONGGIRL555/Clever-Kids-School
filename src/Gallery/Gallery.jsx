import Photo from "./Photo/Photo";
import "./Gallery.css";
import { v4 as ID } from "uuid";

function Gallery() {
  const arr = [
    {
      id: ID(),
      url: "act/1.jpg",
      h: "Image 1 In Class 44",
      p: " Lorem ipsum dolor sit amet consectetur.",
    },
    {
      id: ID(),
      url: "act/2.jpg",
      h: "Image 1 In Class 44",
      p: " Lorem ipsum dolor sit amet consectetur.",
    },
    {
      id: ID(),
      url: "act/3.jpg",
      h: "Image 1 In Class 44",
      p: " Lorem ipsum dolor sit amet consectetur.",
    },
    {
      id: ID(),
      url: "act/4.jpg",
      h: "Image 1 In Class 44",
      p: " Lorem ipsum dolor sit amet consectetur.",
    },
    {
      id: ID(),
      url: "act/5.jpg",
      h: "Image 1 In Class 44",
      p: " Lorem ipsum dolor sit amet consectetur.",
    },
    {
      id: ID(),
      url: "act/6.jpg",
      h: "Image 1 In Class 44",
      p: " Lorem ipsum dolor sit amet consectetur.",
    },
    {
      id: ID(),
      url: "act/7.jpg",
      h: "Image 1 In Class 44",
      p: " Lorem ipsum dolor sit amet consectetur.",
    },
    {
      id: ID(),
      url: "act/8.jpg",
      h: "Image 1 In Class 44",
      p: " Lorem ipsum dolor sit amet consectetur.",
    },
    {
      id: ID(),
      url: "act/9.jpg",
      h: "Image 1 In Class 44",
      p: " Lorem ipsum dolor sit amet consectetur.",
    },
    {
      id: ID(),
      url: "act/1.jpg",
      h: "Image 1 In Class 44",
      p: " Lorem ipsum dolor sit amet consectetur.",
    },
  ];

  const ArrList = arr.map((photo) => {
    return <Photo key={photo.id} photo={photo}></Photo>;
  });
  return (
    <div className="Gallery" id="Gallery">
      {ArrList}
    </div>
  );
}

export default Gallery;
