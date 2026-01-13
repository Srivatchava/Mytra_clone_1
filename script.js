console.log("hi wel");

let categoryItem = Array.from(document.getElementsByClassName('categoryItem'));
// console.log(categoryItem);

//categories array with categoryitem objects
categories = [{
    imagePath: "category_imgs/category1.png",
    category: "Ethnic wear",
    discount: "50-60 OFF"
},
{
    imagePath: "category_imgs/category2.png",
    category: "Causual",
    discount: "50-60 OFF"
},
{
    imagePath: "category_imgs/category3.png",
    category: "mens activewear",
    discount: "50-60 OFF"
},
{
    imagePath: "category_imgs/category4.png",
    category: "womens activewear",
    discount: "50-60 OFF"
},
{
    imagePath: "category_imgs/category5.png",
    category: "western wear",
    discount: "50-60 OFF"
},
{
    imagePath: "category_imgs/category6.png",
    category: "sportswear",
    discount: "50-60 OFF"
},
{
    imagePath: "category_imgs/category1.png",
    category: "Ethnic wear",
    discount: "50-60 OFF"
},
{
    imagePath: "category_imgs/category2.png",
    category: "Causual",
    discount: "50-60 OFF"
},
{
    imagePath: "category_imgs/category3.png",
    category: "mens activewear",
    discount: "50-60 OFF"
},
{
    imagePath: "category_imgs/category4.png",
    category: "womens activewear",
    discount: "50-60 OFF"
},
{
    imagePath: "category_imgs/category5.png",
    category: "western wear",
    discount: "50-60 OFF"
},
{
    imagePath: "category_imgs/category6.png",
    category: "sportswear",
    discount: "50-60 OFF"
},
{
    imagePath: "category_imgs/category1.png",
    category: "Ethnic wear",
    discount: "50-60 OFF"
},
{
    imagePath: "category_imgs/category2.png",
    category: "Causual",
    discount: "50-60 OFF"
},
{
    imagePath: "category_imgs/category3.png",
    category: "mens activewear",
    discount: "50-60 OFF"
},
{
    imagePath: "category_imgs/category4.png",
    category: "womens activewear",
    discount: "50-60 OFF"
},
{
    imagePath: "category_imgs/category5.png",
    category: "western wear",
    discount: "50-60 OFF"
},
{
    imagePath: "category_imgs/category6.png",
    category: "sportswear",
    discount: "50-60 OFF"
}
]


categoryItem.forEach((element, i) => {
    element.getElementsByClassName('categoryImage')[0].src = categories[i].imagePath
    // console.log(categories[i].imagePath);
    element.getElementsByClassName('categoryName')[0].innerText=categories[i].category

})