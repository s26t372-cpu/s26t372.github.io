const features = [
  {
    img: "pie1.jpg",
    text: "香ばしいパイ生地が特徴で、程よいサクサク感が人気の秘訣です"
  },
  {
    img: "pie2.jpg",
    text: "甘さ控えめで食べやすく、味気ないわけでもないほどよさが魅力です！"
  },
  {
    img: "pie3.jpg",
    text: "お土産として人気で、幅広い世代に愛されています。"
  }
];

let index = 0;

function nextFeature() {
  index = (index + 1) % features.length;

  document.getElementById("pieImg").src = features[index].img;
  document.getElementById("featureText").innerText = features[index].text;
}
