console.log("hi wel");

let categoryItem = Array.from(document.getElementsByClassName('categoryItem'));
// console.log(categoryItem);

//categories array with categoryitem objects
categories = [{
    imagePath: "category_imgs/category1.png",
    category: "ethic wear",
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
    category: "ethic wear",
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
    category: "ethic wear",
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
    element.getElementsByClassName('categoryName')[0].innerText = categories[i].category
    // console.log(element.getElementsByClassName('categoryButton')[0]);
    element.getElementsByClassName('categoryButton')[0].href=`products.html?category=${categories[i].category}`
})


//products scrpit

products = [{ category: "ethic wear", imagePath: "product_imgs/category1-image1.png", productName: "Kulcha", productDescription: "Kulcha the best mall", productPrice: "Rs 500" }
    , { category: "ethic wear", imagePath: "product_imgs/category1-image2.png", productName: "Kulcha", productDescription: "Kulcha the best mall", productPrice: "Rs 500" },
{ category: "ethic wear", imagePath: "product_imgs/category1-image3.png", productName: "Kulcha", productDescription: "Kulcha the best mall", productPrice: "Rs 500" },
{ category: "ethic wear", imagePath: "product_imgs/category1-image4.png", productName: "Kulcha", productDescription: "Kulcha the best mall", productPrice: "Rs 500" },
,{ category: "Causual", imagePath: "product_imgs/category2-image1.png", productName: "Roadter", productDescription: "Roadter the best mall", productPrice: "Rs 800" },
,{ category: "Causual", imagePath: "product_imgs/category2-image2.png", productName: "Roadter", productDescription: "Roadter the best mall", productPrice: "Rs 800" },
,{ category: "Causual", imagePath: "product_imgs/category2-image3.png", productName: "Roadter", productDescription: "Roadter the best mall", productPrice: "Rs 800" },
,{ category: "Causual", imagePath: "product_imgs/category2-image4.png", productName: "Roadter", productDescription: "Roadter the best mall", productPrice: "Rs 800" },
,]




const params = new URLSearchParams(window.location.search)
const category = params.get('category')
//console.log(params.get('category'))
console.log("category from URL:", category);

products.forEach((product) => {
    if (product.category.toLowerCase() === category?.toLowerCase()) {
        console.log('added the products');  
        const productItemEle=document.createElement('div')
        productItemEle.className='productItem'

        const imgEle = document.createElement("img")
        imgEle.src = product.imagePath
        productItemEle.appendChild(imgEle)

        const productTextEle=document.createElement("div")
        productTextEle.className='productText'

        const productNameEle=document.createElement('h6')
        productNameEle.innerText=product.productName
        const productDescriptionEle=document.createElement('p')
        productDescriptionEle.innerText=product.productDescription
        const productPriceEle=document.createElement('span')
        productPriceEle.innerText=product.productPrice

        productTextEle.appendChild(productNameEle)
        productTextEle.appendChild(productDescriptionEle)
        productTextEle.appendChild(productPriceEle) 
        
        
        productItemEle.appendChild(productTextEle)

        document.querySelector('.productsList').appendChild(productItemEle)
    }
})




