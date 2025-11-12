import "./Opinons.css";
import { v4 as MyId } from "uuid";
import Opinin from "./Opinin/Opinion";
import Slider from "react-slick";
const reviews = [
  {
    id: MyId(),
    name: "Sarah Ahmed",
    role: "Mother",
    des: "Clever Kids School is amazing! My daughter became more confident and creative. The teachers are caring, patient, and make learning joyful every single day.",
    img: "https://i.pravatar.cc/150?img=1",
  },
  {
    id: MyId(),
    name: "Omar Hassan",
    role: "Father",
    des: "I’m very happy with Clever Kids School. The teaching style is modern, engaging, and helps children grow strong in both academics and personal character.",
    img: "https://i.pravatar.cc/150?img=2",
  },
  {
    id: MyId(),
    name: "Lina Mostafa",
    role: "Student",
    des: "I really love my school! We always have fun projects, kind teachers, and so many activities that make every subject easy and exciting to understand.",
    img: "https://i.pravatar.cc/150?img=3",
  },
  {
    id: MyId(),
    name: "Ahmed Ali",
    role: "Father",
    des: "Clever Kids School gives my son a safe, supportive place to learn and grow. His English, teamwork, and confidence have improved more than I expected.",
    img: "https://i.pravatar.cc/150?img=4",
  },
  {
    id: MyId(),
    name: "Mona Samir",
    role: "Mother",
    des: "I highly recommend this school! It offers a great balance between learning and play, helping every child grow happily, confidently, and with curiosity.",
    img: "https://i.pravatar.cc/150?img=5",
  },
];

const settings = {
  dots: true,
  arrows: false,
  infinite: true,
  speed: 500,
  slidesToShow: 3,
  slidesToScroll: 1,
  autoplay: true,
  autoplaySpeed: 2000,
  cssEase: "linear",
  pauseOnHover: true,
  pauseOnFocus: true,
  responsive: [
    {
      breakpoint: 800,
      settings: {
        slidesToShow: 1,
        slidesToScroll: 1,
      },
    },

    {
      breakpoint: 1400,
      settings: {
        slidesToShow: 2,
        slidesToScroll: 1,
        initialSlide: 2,
      },
    },
    {
      breakpoint: 10000,
      settings: {
        slidesToShow: 3,
        slidesToScroll: 1,
        infinite: true,
      },
    },
  ],
};

const reviewsmap = reviews.map((r) => {
  return <Opinin key={r.id} rev={r}></Opinin>;
});
export default function Opinins() {
  return (
    <div className="opinins">
      <div className="container">
        <h1 className="maintitle">Parents feedback</h1>

        <Slider {...settings}>{reviewsmap}</Slider>
      </div>
    </div>
  );
}
