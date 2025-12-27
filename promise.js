// console.log("hello")
// console.log("hello")
// console.log("hello")
// console.log("hello")
// console.log("hello")
// console.log("hello")
// console.log("bye")
// const data = fetch ("database")
// console.log(data)
// req
// read
// req
// async - await

// fetch("https://dummyjson.com/products")
//   .then((data) => {
//     return data.json();
//   })
//   .then((data) => {
//     console.log(data);
//   });

// const data={
//     name:"abc",
//     age:12
// }

// const jsonData={
//     "name":"abc",
//     "age":12
// }

// console.log(jData)
// callback
// JSON
// const data={
//     name:"abc",
//     age:12
// }
// console.log(data)
// console.log()
// const jData=JSON.stringify(data)
// console.log(jData)
// console.log(JSON.parse(jData))

// file read
// fetch from api

// Promise
// pending
// fulfilled
// reject

// const p = new Promise((resolve, reject) => {
//   let isRead = false;
//   if (isRead) {
//     resolve("Data is read");
//   } else {
//     reject("data is  not read");
//   }
// });
// p.then((data) => {
//   console.log(data);
// }).catch((err) => {
//   console.log(err);
// });

// Api
// frontend(html+css+js+react)---API---backend(node js )------database(mongodb)
// API

// API
// fetch("https://dummyjson.com/products", {
// method:"GET"== read
// method:"POST"== create
// method:"DELETE" == delete
// method:"PUT" == update  all field
// method:"PATCH"== update  Single data or field
// });
// httpMethod(Protocol) =https
// domainName=dummyjson.com
// endPoint=products
// url=http method+domainName +end
// method  methods
// Get,post,Put,patch,delete
// abc -user
// fetch('https://abc.com/users',{
//     method:"GET"
// })

// fetch("https://dummyjson.com/products", {
//   method: "GET",
// })
//   .then((data) => {
//     return data.json();
//   })
//   .then((d) => {
//     console.log(d.products);
//     d.products.forEach((item)=>{
//         console.log(item.title)
//         console.log(item.price)
//         console.log(item.rating)
//     })

//   })
//   .catch((error) => {
//     console.log(error);
//   });

// async-await
// const getProducts = async () => {
//   let res = await fetch("https://dummyjson.com/products");
//   res = await res.json();
//   console.log(res);
// };
// getProducts();





// dom and event 
// class and object 
// error handling 
// switch