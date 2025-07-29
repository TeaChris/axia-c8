//
// console.log('we are logging some data here and there')
// console.log('we are logging some data here in the terminal')
// fetch('https://jsonplaceholder.typicode.com/posts/1')
//   .then((data) => {
//     console.log(data)
//     // const posts = data.map((post) => {
//     //   return `<li>Title: ${post.body}</li>`
//     // })
//     // document.querySelector('ul').innerHTML = posts.join('')
//   })
//   .catch((error) => {
//     console.error('There has been a problem with your fetch operation:', error)
//   })

// console.log('we are logging some data here')
// console.log('we are logging some data there')

//   ok === successful response ==> 200, 201

//  not ok === unsuccessful response ==> 400, 401, 404, 500

// async await
// synchronous vs asynchronous
// synchronous code runs in sequence, one after another
// asynchronous code runs in parallel, not blocking the main thread

async function getPost() {
  try {
    let response = await fetch('https://jsonplaceholder.typicode.com/posts/1')

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }

    let post = await response.json()

    console.log(post)
  } catch (error) {
    console.error('There has been a problem with your fetch operation:', error)
  }
}

getPost()
